import Menu from '../components/Menu';

const disciplinas = [
    { id: 1, nome: 'Front-end', desc: 'HTML, CSS, JavaScript e React', progresso: 65, status: 'Em progresso', aulas: 18, feitas: 12 },
    { id: 2, nome: 'UX Design', desc: 'Fundamentos de design e usabilidade', progresso: 34, status: 'Em progresso', aulas: 15, feitas: 5 },
    { id: 3, nome: 'Back-end', desc: 'Node.js, APIs REST e banco de dados', progresso: 0, status: 'Não iniciado', aulas: 20, feitas: 0 },
    { id: 4, nome: 'Banco de Dados', desc: 'SQL, modelagem relacional e NoSQL', progresso: 100, status: 'Concluído', aulas: 12, feitas: 12 },
];

export default function DisciplinasPage() {
    return (
        <div className="dashboard">
            <Menu />
            <div className="dashboard__container">
                <div className="welcome">
                    <h2>Disciplinas</h2>
                    <p>Acompanhe o progresso de todas as suas disciplinas.</p>
                </div>
                {disciplinas.map(d => (
                    <div key={d.id} className="card">
                        <div className="card__body">
                            <span className="card__badge">{d.status}</span>
                            <h3 className="card__title">{d.nome}</h3>
                            <p className="card__description">{d.desc}</p>
                            <p className="card__description">{d.feitas} de {d.aulas} aulas concluídas</p>
                            <div className="card__progress">
                                <div style={{ width: `${d.progresso}%` }} />
                            </div>
                        </div>
                        <button className="card__button">
                            {d.progresso === 0 ? 'Iniciar' : d.progresso === 100 ? 'Revisar' : 'Continuar'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
