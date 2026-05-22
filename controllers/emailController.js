const { BrevoClient } = require('@getbrevo/brevo')

function gerarCodigo() {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

const codigos = {}

async function enviarCodigo(req, res) {
  const { email } = req.body
  if (!email) return res.status(400).json({ erro: 'Email obrigatório!' })

  const codigo = gerarCodigo()
  codigos[email] = { codigo, expira: Date.now() + 10 * 60 * 1000 }

  try {
    const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY })
    await brevo.transactionalEmails.sendTransacEmail({
      sender: { name: 'TechRepair', email: 'chatzap.verificacao@gmail.com' },
      to: [{ email }],
      subject: '🔐 Seu código — TechRepair',
      htmlContent: `
        <div style="font-family:sans-serif;max-width:400px;margin:0 auto;padding:32px;background:#f8f9fa;border-radius:16px;border:1px solid #dee2e6;">
          <h1 style="color:#0066cc;">🔧 TechRepair</h1>
          <p>Seu código de verificação:</p>
          <div style="background:#fff;border:2px solid #0066cc;border-radius:12px;padding:24px;text-align:center;margin:24px 0;">
            <span style="font-size:42px;font-weight:900;color:#0066cc;letter-spacing:8px;">${codigo}</span>
          </div>
          <p style="color:#666;font-size:13px;">Expira em 10 minutos.</p>
        </div>
      `
    })
    res.json({ mensagem: 'Código enviado!' })
  } catch (erro) {
    console.log('Erro email:', erro.message)
    res.status(500).json({ erro: 'Erro ao enviar email!' })
  }
}

function verificarCodigo(req, res) {
  const { email, codigo } = req.body
  const dados = codigos[email]
  if (!dados) return res.status(400).json({ erro: 'Código não encontrado!' })
  if (Date.now() > dados.expira) {
    delete codigos[email]
    return res.status(400).json({ erro: 'Código expirado!' })
  }
  if (dados.codigo !== codigo)
    return res.status(400).json({ erro: 'Código incorreto!' })
  delete codigos[email]
  res.json({ mensagem: 'Email verificado!', verificado: true })
}

module.exports = { enviarCodigo, verificarCodigo }
