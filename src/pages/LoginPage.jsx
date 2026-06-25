import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import InputField from '../components/InputField';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();
    const { setUsuario } = useUsuario();

    function handleSubmit(e) {
        e.preventDefault();
        if (!email || !senha) { setErro('Preencha todos os campos'); return; }
        setErro('');
        setUsuario(email);
        navigate('/dashboard');
    }

    return (
        <div className="container">
            <div className="hero">
                <p>"Educação não é o aprendizado de fatos, mas treinamento da mente para pensar."<span>Albert Einstein</span></p>
            </div>
            <div className="formulario">
                <div>
                    <h1>Bem-vindo de volta</h1>
                    <p>Insira suas credenciais para acessar seu painel acadêmico</p>
                    <form onSubmit={handleSubmit}>
                        <InputField label="Username do GitHub" type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu username do GitHub" />
                        <div>
                            <label htmlFor="senha">Senha <Link to="/esqueceu" style={{float:'right', fontWeight:400}}>Esqueceu?</Link></label>
                            <input id="senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="Digite sua senha" />
                        </div>
                        {erro && <p className="erro">{erro}</p>}
                        <button type="submit">Entrar</button>
                    </form>
                    <p className="registre-se">Não tem uma conta? <Link to="/registro">Registre-se agora.</Link></p>
                </div>
            </div>
        </div>
    );
}
