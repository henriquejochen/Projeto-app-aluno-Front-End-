import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

export default function RegistroPage() {
    const [passo, setPasso] = useState(1);
    const [cpf, setCpf] = useState('');
    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();

    function handleProsseguir(e) {
        e.preventDefault();
        if (!cpf) { setErro('Preencha o CPF'); return; }
        setErro(''); setPasso(2);
    }

    function handleCadastrar(e) {
        e.preventDefault();
        if (!nome || !telefone || !email || !senha) { setErro('Preencha todos os campos'); return; }
        setErro('');
        navigate('/');
    }

    return (
        <div className="container">
            <div className="hero">
                <p>"Educação não é o aprendizado de fatos, mas treinamento da mente para pensar."<span>Albert Einstein</span></p>
            </div>
            <div className="formulario">
                <div>
                    <h1>Cadastre-se</h1>
                    {passo === 1 && (
                        <>
                            <p>Passo 1 de 2. Insira seu CPF para prosseguir.</p>
                            <form onSubmit={handleProsseguir}>
                                <InputField label="CPF" type="text" value={cpf} onChange={e => setCpf(e.target.value)} placeholder="000.000.000-00" />
                                {erro && <p className="erro">{erro}</p>}
                                <button type="submit">Prosseguir</button>
                            </form>
                        </>
                    )}
                    {passo === 2 && (
                        <>
                            <p>Passo 2 de 2. Insira seus dados para finalizar.</p>
                            <form onSubmit={handleCadastrar}>
                                <InputField label="Nome" type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome completo" />
                                <InputField label="Telefone" type="tel" value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="(99) 99999-9999" />
                                <InputField label="E-mail" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@email.com" />
                                <InputField label="Senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} />
                                {erro && <p className="erro">{erro}</p>}
                                <button type="submit">Cadastrar</button>
                            </form>
                        </>
                    )}
                    <p className="registre-se">Já tem uma conta? <Link to="/">Faça login.</Link></p>
                </div>
            </div>
        </div>
    );
}
