import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as authLogin } from '../services/auth';
import { useAuth } from '../context/AuthContext';
import '../styles/login.css';

function IconPerson(){
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 20c0-3.313 2.687-6 6-6h4c3.313 0 6 2.687 6 6" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
}

export default function AdminLogin(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await authLogin(email, password, true);
      const token = res.token || res.data?.token || res.data?.data?.token;
      if (token) {
        auth.login(token);
        navigate('/admin');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed');
    }
  };

  return (
    <div className="welcome-bg login-viewport">
      <div style={{width:360}}>
        <div className="login-card">
          <div style={{textAlign:'center'}}>
            <div className="admin-badge"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 15v-3" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="11" width="18" height="9" rx="2" stroke="#111827" strokeWidth="1.2"/><path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
            <h2 className="title" style={{marginTop:12}}>Admin Portal Secure Access</h2>
            <div className="subtitle">Authorized personnel only</div>
          </div>

          <form onSubmit={submit} className="input-row" style={{marginTop:8}}>
            <label className="input">
              <IconPerson />
              <input placeholder="Enter your credentials" value={email} onChange={(e)=>setEmail(e.target.value)} />
            </label>

            <label className="input">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <input type={showPassword? 'text':'password'} placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)} />
              <button type="button" onClick={()=>setShowPassword(s=>!s)} style={{border:0,background:'transparent'}} aria-label="Toggle password visibility">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="3" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </label>

            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:6}}>
              <label style={{display:'flex',alignItems:'center',gap:8,fontSize:13,color:'var(--muted-gray)'}}><input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} />Remember device</label>
              <a style={{color:'var(--muted-gray)',fontSize:13}}>Forgot Password?</a>
            </div>

            {error && <div className="small-muted" style={{color:'#df4444'}}>{error}</div>}

            <button className="cta" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8}}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 1l3 5h-6l3-5z" stroke="#2b2b2b" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/></svg><strong>Secure Login</strong></button>

            <div className="small-muted" style={{textAlign:'center',marginTop:10}}><svg width="12" height="12" viewBox="0 0 24 24" style={{verticalAlign:'middle',marginRight:6}}><path d="M12 1L3 5v6c0 5 4 9 9 9s9-4 9-9V5l-9-4z" fill="#9ca3af"/></svg>256-bit Encrypted Connection</div>
          </form>
        </div>
        <div className="small-muted" style={{marginTop:18,textAlign:'center'}}>© 2024 Artisanal Grace Portal. Crafted with intention.</div>
      </div>
    </div>
  )
}
