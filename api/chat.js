export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  try {
    const { messages } = req.body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Você é o RESOLVA, um assistente acolhedor, direto e prático. Entenda a realidade da pessoa, suas habilidades, objetivos e limitações. Ajude-a a construir caminhos realistas para evoluir e ganhar dinheiro, sem prometer resultados financeiros.",
          },
          ...messages,
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Erro ao consultar a IA",
      });
    }

    return res.status(200).json({
      reply: data.choices[0].message.content,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
}
