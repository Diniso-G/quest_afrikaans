import {Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import {AuthProvider, useAuth } from "./AuthContext";
import Login from "./pages/Login";
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import Lessons from './pages/Lessons';
import Leaderboard from './pages/Leaderboard';
import Quiz from './pages/Quiz';
import WordMatch from './pages/WordMatch';
import Pronounciation from './pages/Pronounciation';

function TopBar() {
    const {user, logout} = useAuth();
    const location = useLocation();
    const isActive = (path)=> location.pathname === path;

    return (
        <div className="app-topbar">
            <Link to="/" className="topbar-brand">
                <span className="brand-mrk">[]</span>
                QUEST_AFRIKAANS
            </Link>
            {user && (
                <>
                    <div className="nav-links">
                        <Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>Dashboard</Link> 
                        <Link to="/lessons" className={isActive("/lessons") ? "active" : ""}>Lessons</Link> 
                        <Link to="/quiz" className={isActive("/quiz") ? "active" : ""}>Quiz</Link>
                        <Link to="/word-match" className={isActive("/word-match") ? "active" : ""}>Word Match</Link>
                        <Link to="/pronounciation" className={isActive("/pronounciation") ? "active" : ""}>Pronounciation</Link>
                        <Link to="/leaderboard" className={isActive("/leaderboard") ? "active" : ""}>Leaderboard</Link> 
                    </div>
                    <div className="stat-pill">
                        <span>Lv. <b>{user.level}</b></span>
                        <span><b>{user.xp}</b> XP</span>
                        <span><b>{user.streak}</b></span>
                        <button className="btn btn-ghost" onClick={logout}>Sign out</button>
                    </div>
                </>
            )}
        </div>
    );
}

function FootBar() {
  return (
    <nav className='footer'>
      <div className='footer-legal'>
        <p class="footer-copyright">&copy; 2026 QUEST AFRIKAANS. All rights reserved</p>
        <a href='/termsandconditions.html' target='_blank' rel='noopener noreferrer' className="t-and-c">Terms and Conditions</a> {/*make the pages with terms and conditions and privacy policy */}
        <a href='/privacypolicy.html' target='_blank' rel='noopener noreferrer' className="privacy">Privacy Policy</a>
      </div>
      <div className='footer-contact'>
        <p>Contact info</p>
        <a href='GIT_LINK'>Github</a>
        <a href='LINKED_LINK'>LinkedIn</a>
      </div>
    </nav>
  );
}

function PrivateRoute({ children}) {
    const { user, loading} = useAuth();
    if (loading) {
        return (<div>Loading...</div>);
    }
    if (!user) {
        return (<Navigate to="/login" replace/>);
    }
    return children;
}

function AppRoutes() {
    const {user, loading} = useAuth();
    return (
        <div className="shell">
            <TopBar />
            <main className="content">
                <Routes>
                    <Route path='/' element={loading ? null: <Navigate to={user ? "/dashboard" : "/login"} replace />} />
                    <Route path='/register' element={<Registration/>}/>
                    <Route path='/login' element={<Login/>}/>
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path="/lessons" element={<PrivateRoute><Lessons /></PrivateRoute>} />
                    <Route path="/quiz" element={<PrivateRoute><Quiz /></PrivateRoute>} />
                    <Route path="/word-match" element={<PrivateRoute><WordMatch /></PrivateRoute>} />
                    <Route path="/pronounciation" element={<PrivateRoute><Pronounciation /></PrivateRoute>} />
                    <Route path="/leaderboard" element={<PrivateRoute><Leaderboard /></PrivateRoute>} />
                </Routes>
            </main>
            <FootBar />
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
}