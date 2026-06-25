import { useState } from 'react';
import { Link } from 'react-router-dom';
import InputField from '../components/InputField';

export default function EsqueceuPage() {
    const [email, setEmail] = useState('');
    const [erro, setErro] = useState('');
    const [enviado, setEnviado] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        if (!email) { setErro('Informe seu e-mail'); return; }
        if (!email.includes('@')) { setErro('Informe um e-mail válido'); return; }
        setErro('');
        setEnviado(true);
    }

    return (
        <div className="container">
            <div className="hero">
                <p>"Educação não é o aprendizado de fatos, mas treinamento da mente para pensar."<span>Albert Einstein</span></p>
            </div>
            <div className="formulario">
                <div>
                    <h1>Esqueci minha senha</h1>
                    {enviado ? (
                        <>
                            <p className="sucesso">✓ Link enviado para {email}</p>
                            <p>Verifique sua caixa de entrada e siga as instruções.</p>
                            <Link to="/" style={{display:'block', marginTop:16}}>Voltar para o login</Link>
                        </>
                    ) : (
                        <>
                            <p>Informe seu e-mail para enviarmos o link de redefinição.</p>
                            <form onSubmit={handleSubmit}>
                                <InputField label="Endereço de e-mail" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@email.com" />
                                {erro && <p className="erro">{erro}</p>}
                                <button type="submit">Enviar</button>
                            </form>
                            <p className="registre-se">Lembrou a senha? <Link to="/">Faça login.</Link></p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
