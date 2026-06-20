import { useState } from 'react';
import "./CadastroForm.css";

export default function CadastroForm() {
  // 1. Estado para armazenar os valores dos inputs
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  });

  // 2. Estado para gerenciar as mensagens de erro
  const [erros, setErros] = useState({});

  // 3. Função mágica que atualiza qualquer campo dinamicamente
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value 
    });
  };

  // 4. Regras de validação do formulário
  const validarFormulario = () => {
    let errosTemp = {};

    if (!formData.nome.trim()) errosTemp.nome = "O nome é obrigatório.";
    if (!formData.email.includes('@')) errosTemp.email = "Insira um e-mail válido.";
    if (formData.senha.length < 6) errosTemp.senha = "A senha deve ter pelo menos 6 caracteres.";
    if (formData.senha !== formData.confirmarSenha) {
      errosTemp.confirmarSenha = "As senhas não coincidem.";
    }

    setErros(errosTemp);
    return Object.keys(errosTemp).length === 0; // Retorna true se não houver erros
  };

  // 5. Função de envio
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que a página recarregue

    if (validarFormulario()) {
      alert("Cadastro realizado com sucesso! 🎉");
      console.log("Dados enviados com sucesso:", formData);
      
      // Reseta o formulário
      setFormData({ nome: '', email: '', senha: '', confirmarSenha: '' });
      setErros({});
    }
  };

  return (
    <div className="form-container">
      <h2>Criar Conta</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Nome Completo</label>
          <input 
            type="text" 
            name="nome" 
            value={formData.nome} 
            onChange={handleChange} 
            placeholder="Digite seu nome"
          />
          {erros.nome && <span className="erro-mensagem">{erros.nome}</span>}
        </div>

        <div className="form-group">
          <label>E-mail</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="seu@email.com"
          />
          {erros.email && <span className="erro-mensagem">{erros.email}</span>}
        </div>

        <div className="form-group">
          <label>Senha</label>
          <input 
            type="password" 
            name="senha" 
            value={formData.senha} 
            onChange={handleChange} 
            placeholder="No mínimo 6 caracteres"
          />
          {erros.senha && <span className="erro-mensagem">{erros.senha}</span>}
        </div>

        <div className="form-group">
          <label>Confirmar Senha</label>
          <input 
            type="password" 
            name="confirmarSenha" 
            value={formData.confirmarSenha} 
            onChange={handleChange} 
            placeholder="Confirme sua senha"
          />
          {erros.confirmarSenha && <span className="erro-mensagem">{erros.confirmarSenha}</span>}
        </div>

        <button type="submit" className="btn-enviar">Cadastrar</button>
      </form>
    </div>
  )
}