export async function buscarUsuario(username) {
    const resposta = await fetch(`https://api.github.com/users/${username}`);
    if (!resposta.ok) throw new Error('Usuário não encontrado');
    return resposta.json();
}
