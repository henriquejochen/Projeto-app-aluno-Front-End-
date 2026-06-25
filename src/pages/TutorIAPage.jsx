import { useState } from 'react';
import Menu from '../components/Menu';

const msgInicial = [{ id: 1, autor: 'ia', texto: 'Olá! Sou o Tutor IA. Como posso te ajudar nos estudos hoje?' }];

export default function TutorIAPage() {
    const [chat, setChat] = useState(msgInicial);
    const [mensagem, setMensagem] = useState('');

    function handleEnviar(e) {
        e.preventDefault();
        if (!mensagem.trim()) return;
        const nova = { id: chat.length + 1, autor: 'aluno', texto: mensagem };
        const resposta = {
            id: chat.length + 2,
            autor: 'ia',
            texto: `Boa pergunta sobre "${mensagem}"! Vou te ajudar a entender melhor esse conceito. Continue estudando! 💪`
        };
        setChat(prev => [...prev, nova, resposta]);
        setMensagem('');
    }

    return (
        <div className="dashboard">
            <Menu />
            <div className="dashboard__container">
                <div className="welcome">
                    <h2>Tutor IA</h2>
                    <p>Tire suas dúvidas com o assistente de estudos.</p>
                </div>
                <div className="card" style={{ flexDirection: 'column' }}>
                    <div className="chat__messages">
                        {chat.map(msg => (
                            <div key={msg.id} className={`chat__msg chat__msg--${msg.autor}`}>
                                <span className={`chat__bubble chat__bubble--${msg.autor}`}>{msg.texto}</span>
                            </div>
                        ))}
                    </div>
                    <form className="chat__form" onSubmit={handleEnviar}>
                        <input
                            className="chat__input"
                            type="text"
                            value={mensagem}
                            onChange={e => setMensagem(e.target.value)}
                            placeholder="Digite sua dúvida..."
                        />
                        <button type="submit" className="card__button" style={{ margin: 0, padding: '10px 20px' }}>
                            Enviar
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
