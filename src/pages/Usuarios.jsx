import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Usuarios() {
  const { peticionProtegida, usuario } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('');
  const [procesando, setProcesando] = useState(null);
  const [editando, setEditando] = useState(null);
  const [formEdicion, setFormEdicion] = useState({nombre:'',apellidos:'',correo:'',rol:'CLIENTE',habilitado:true,password:''});
  const cargar = useCallback(async () => {
    setError(''); setCargando(true);
    try { setUsuarios(await peticionProtegida('/api/v1/usuarios')); }
    catch (err) { setError(err.message); }
    finally { setCargando(false); }
  }, [peticionProtegida]);
  useEffect(() => { cargar(); }, [cargar]);

  async function cambiarEstado(u) {
    const accion = u.habilitado ? 'deshabilitar' : 'habilitar';
    if (!window.confirm(`¿Quieres ${accion} la cuenta de ${u.correo}?`)) return;
    setProcesando(u.id); setError('');
    try {
      const actualizado = await peticionProtegida(`/api/v1/usuarios/${u.id}/estado`, {
        method: 'PATCH', body: JSON.stringify({ habilitado: !u.habilitado })
      });
      setUsuarios(anterior => anterior.map(x => x.id === u.id ? actualizado : x));
    } catch (err) { setError(err.message); }
    finally { setProcesando(null); }
  }

  function iniciarEdicion(u) { setEditando(u.id); setFormEdicion({nombre:u.nombre,apellidos:u.apellidos,correo:u.correo,rol:u.rol,habilitado:u.habilitado,password:''}); }
  async function guardarEdicion(e) { e.preventDefault(); setError(''); setProcesando(editando); try { const payload={...formEdicion}; if(!payload.password) delete payload.password; const actualizado=await peticionProtegida(`/api/v1/usuarios/${editando}`,{method:'PUT',body:JSON.stringify(payload)}); setUsuarios(xs=>xs.map(x=>x.id===editando?actualizado:x)); setEditando(null); } catch(err) { setError(err.message); } finally { setProcesando(null); } }
  async function eliminarUsuario(u) { if(!window.confirm(`¿Eliminar la cuenta ${u.correo}? Si tiene órdenes asociadas, deberás deshabilitarla.`)) return; setProcesando(u.id); setError(''); try { await peticionProtegida(`/api/v1/usuarios/${u.id}`,{method:'DELETE'}); setUsuarios(xs=>xs.filter(x=>x.id!==u.id)); } catch(err) { setError(err.message); } finally { setProcesando(null); } }

  const visibles = usuarios.filter(u =>
    (!filtro || u.rol === filtro) &&
    `${u.nombre} ${u.apellidos} ${u.correo}`.toLowerCase().includes(busqueda.toLowerCase())
  );
  return <main className="container py-5">
    <h1>Administración de usuarios</h1>
    <p><Link to="/admin/productos" className="btn btn-outline-primary">Administrar productos</Link></p>
    <p className="text-muted">Usuarios registrados en Spring Boot y la base de datos configurada. Deshabilitar una cuenta evita que vuelva a autenticarse sin borrar su historial.</p>
    <p><Link to="/nuevou" className="btn btn-success">Crear usuario</Link>{' '}<Link to="/">Volver a la tienda</Link></p>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    <div className="row mb-3 g-2">
      <div className="col-md-6"><input className="form-control" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar nombre o correo" aria-label="Buscar usuarios" /></div>
      <div className="col-md-3"><select className="form-select" value={filtro} onChange={e => setFiltro(e.target.value)} aria-label="Filtrar por rol"><option value="">Todos los roles</option><option value="ADMIN">Administrador</option><option value="VENDEDOR">Vendedor</option><option value="CLIENTE">Cliente</option></select></div>
    </div>
    {cargando ? <p role="status">Cargando usuarios...</p> : <div className="table-responsive"><table className="table table-striped"><thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
      {visibles.map(u => <tr key={u.id}><td>{u.id}</td><td>{u.nombre} {u.apellidos}</td><td>{u.correo}</td><td>{({ADMIN:'Administrador',VENDEDOR:'Vendedor',CLIENTE:'Cliente'}[u.rol] || u.rol)}</td><td>{u.habilitado ? 'Activo' : 'Deshabilitado'}</td><td><div className="d-flex flex-wrap gap-1"><button type="button" className="btn btn-sm btn-outline-primary" disabled={procesando===u.id} onClick={()=>iniciarEdicion(u)}>Editar</button><button type="button" className={`btn btn-sm ${u.habilitado ? 'btn-outline-warning' : 'btn-outline-success'}`} disabled={procesando === u.id || (usuario?.id === u.id && u.habilitado)} onClick={() => cambiarEstado(u)}>{u.habilitado ? 'Deshabilitar' : 'Habilitar'}</button><button type="button" className="btn btn-sm btn-outline-danger" disabled={procesando===u.id || usuario?.id===u.id} onClick={()=>eliminarUsuario(u)}>Eliminar</button></div></td></tr>)}
      {visibles.length === 0 && <tr><td colSpan="6">No hay usuarios para mostrar.</td></tr>}
    </tbody></table></div>}
    {editando!==null&&<section className="card mt-4"><div className="card-body"><h2 className="h5">Editar usuario #{editando}</h2><form className="row g-2" onSubmit={guardarEdicion}>{['nombre','apellidos','correo'].map(k=><div className="col-md-4" key={k}><label className="form-label" htmlFor={`editar-${k}`}>{k}</label><input id={`editar-${k}`} className="form-control" required type={k==='correo'?'email':'text'} value={formEdicion[k]} onChange={e=>setFormEdicion({...formEdicion,[k]:e.target.value})}/></div>)}<div className="col-md-4"><label className="form-label" htmlFor="editar-rol">Rol</label><select id="editar-rol" className="form-select" value={formEdicion.rol} onChange={e=>setFormEdicion({...formEdicion,rol:e.target.value})}><option value="CLIENTE">Cliente</option><option value="VENDEDOR">Vendedor</option><option value="ADMIN">Administrador</option></select></div><div className="col-md-4"><label className="form-label" htmlFor="editar-password">Nueva contraseña (opcional)</label><input id="editar-password" className="form-control" type="password" minLength="12" value={formEdicion.password} onChange={e=>setFormEdicion({...formEdicion,password:e.target.value})}/></div><div className="col-12"><button className="btn btn-success" disabled={procesando!==null}>Guardar cambios</button>{' '}<button type="button" className="btn btn-outline-secondary" onClick={()=>setEditando(null)}>Cancelar</button></div></form></div></section>}
  </main>;
}

export function NuevoUsuario() {
  const { peticionProtegida } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ nombre: '', apellidos: '', correo: '', password: '', rol: 'CLIENTE' });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  async function enviar(e) {
    e.preventDefault(); setError(''); setGuardando(true);
    try { await peticionProtegida('/api/v1/usuarios', { method: 'POST', body: JSON.stringify(form) }); nav('/usuarios'); }
    catch (err) { setError(err.message); }
    finally { setGuardando(false); }
  }
  return <main className="container py-5" style={{ maxWidth: 760 }}><h1>Nuevo usuario</h1><p className="text-muted">La cuenta se guardará en la base de datos con su contraseña protegida mediante BCrypt.</p>
    <form className="row g-3" onSubmit={enviar}>
      {['nombre','apellidos','correo','password'].map(k => <div className="col-md-6" key={k}><label className="form-label text-capitalize" htmlFor={`nuevo-${k}`}>{k === 'password' ? 'Contraseña temporal' : k}</label><input id={`nuevo-${k}`} className="form-control" required minLength={k === 'password' ? 12 : undefined} maxLength={k === 'password' ? 128 : undefined} type={k === 'correo' ? 'email' : k === 'password' ? 'password' : 'text'} value={form[k]} autoComplete="off" onChange={e => setForm({...form, [k]: e.target.value})}/></div>)}
      <div className="col-md-6"><label className="form-label" htmlFor="nuevo-rol">Rol</label><select id="nuevo-rol" className="form-select" value={form.rol} onChange={e => setForm({...form, rol: e.target.value})}><option value="CLIENTE">Cliente</option><option value="VENDEDOR">Vendedor</option><option value="ADMIN">Administrador</option></select></div>
      {error && <p className="text-danger" role="alert">{error}</p>}
      <div><button className="btn btn-success" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar usuario'}</button>{' '}<Link to="/usuarios">Cancelar</Link></div>
    </form>
  </main>;
}
