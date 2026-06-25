import { useState, useEffect } from 'react';
import { useUsuario } from '../context/UsuarioContext';
import { buscarUsuario } from '../services/githubService';
import Menu from '../components/Menu';

const disciplinas = [
    { id: 1, nome: 'Front-end', aula: 'Aula 2 - Git + GitHub', progresso: 65 },
    { id: 2, nome: 'UX Design', aula: 'Aula 3 - Usabilidade', progresso: 34 },
];

const indicadores = [
    { badge: 'Tempo de estudo', titulo: '12h 45m', desc: 'Esta semana' },
    { badge: 'Tarefas pendentes', titulo: '2', desc: 'Próximo vencimento em 2 dias' },
    { badge: 'Discussão com a IA', titulo: '8', desc: 'Tópicos ativos' },
];

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
}

export default function DashboardPage() {
    const { usuario } = useUsuario();
    const [dadosGit, setDadosGit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function carregar() {
            try {
                const d = await buscarUsuario(usuario || 'github');
                setDadosGit(d);
            } catch (err) {
                setErro(err.message);
            } finally {
                setLoading(false);
            }
        }
        carregar();
    }, [usuario]);

    return (
        <div className="dashboard">
            <Menu />
            <div className="dashboard__container">
                <div className="welcome">
                    {loading && <h2>Carregando...</h2>}
                    {erro && <h2>{getGreeting()}!</h2>}
                    {dadosGit && <h2>{getGreeting()}, {dadosGit.name || dadosGit.login}</h2>}
                    <p>Bem-vindo de volta à sua sessão de estudos. Você tem 2 tarefas para essa semana.</p>
                </div>

                {disciplinas.map(d => (
                    <div key={d.id} className="card">
                        <div className="card__body">
                            <span className="card__badge">Em progresso</span>
                            <h3 className="card__title">{d.nome}</h3>
                            <p className="card__description">{d.aula}</p>
                            <div className="card__progress">
                                <div style={{ width: `${d.progresso}%` }} />
                            </div>
                        </div>
                        <button className="card__button">Retomar estudo</button>
                    </div>
                ))}

                <div className="card__group">
                    {indicadores.map((c, i) => (
                        <div key={i} className="card">
                            <div className="card__body">
                                <span className="card__badge">{c.badge}</span>
                                <h3 className="card__title">{c.titulo}</h3>
                                <p className="card__description">{c.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
