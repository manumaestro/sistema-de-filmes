import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.teorias.createMany({
    data: [
{
    "id": 2,
    "teoria": "Aterrissagem na Lua foi encenada em um estúdio.",
    "filme": "N/A (Evento Histórico)",
    "autor": "Bill Kaysing (popularizado por outros na internet)",
    "categoria": "Teoria da Conspiração",
    "evidencias": "A bandeira americana tremulando no vácuo, a ausência de estrelas nas fotos, e a iluminação não natural das imagens.",
    "popularidade": "Moderada a Alta (persistente desde os anos 70)",
    "status": "Cientificamente Refutada (pela NASA e cientistas independentes)",
    "dataCriacao": "2025-11-03T15:05:00Z"
  },
  
  {
    "id": 3,
    "teoria": "Todo o universo de 'Breaking Bad' e 'Better Call Saul' é um sonho ou coma de Walter White.",
    "filme": "Breaking Bad / Better Call Saul (Série de TV)",
    "autor": "Comunidade de fãs",
    "categoria": "Teoria de Fã",
    "evidencias": "O uso de planos de câmera oníricos, a jornada de Walter parecer 'completa demais' na conclusão, e o final ambíguo.",
    "popularidade": "Média (especialmente popular após o final de Breaking Bad)",
    "status": "Altamente Improvável / Não confirmada",
    "dataCriacao": "2025-11-03T15:06:00Z"
  },
  
  {
    "id": 4,
    "teoria": "Houve problemas de re-gravação e mudança de direção massivos no filme 'Liga da Justiça' de 2017, resultando em duas versões distintas.",
    "filme": "Liga da Justiça (2017)",
    "autor": "Fontes de imprensa e insiders da indústria (originalmente 'The Hollywood Reporter')",
    "categoria": "Rumor / Fato de Produção",
    "evidencias": "Mudanças visuais notáveis nos personagens, o bigode removido digitalmente de Henry Cavill, e o lançamento posterior da 'Snyder Cut'.",
    "popularidade": "Confirmada (o lançamento da 'Snyder Cut' validou muitas alegações)",
    "status": "Confirmada / Fato",
    "dataCriacao": "2025-11-03T15:07:00Z"
  },
  
  {
    "id": 5,
    "teoria": "Os habitantes de 'Matrix' são, na verdade, controlados por um nível secundário da Matrix para aqueles que 'acordaram'.",
    "filme": "The Matrix (Trilogia)",
    "autor": "Análises de Críticos e Filosofia",
    "categoria": "Interpretação Filosófica",
    "evidencias": "A limitação de poderes fora da Matrix, a incapacidade de 'sair' totalmente, e a existência do 'Arquiteto' e 'Oráculo' como mecanismos de controle.",
    "popularidade": "Baixa a Média (popular em círculos acadêmicos e fãs hardcore)",
    "status": "Interpretação Aberta",
    "dataCriacao": "2025-11-03T15:08:00Z"
  },
  
  {
    "id": 6,
    "teoria": "A Apple está desenvolvendo um carro elétrico autônomo ('Apple Car').",
    "filme": "N/A (Boato de Tecnologia)",
    "autor": "Jornalistas e analistas de cadeia de suprimentos (e.g., Ming-Chi Kuo)",
    "categoria": "Boato de Tecnologia / Produto",
    "evidencias": "Contratação de engenheiros automotivos e inteligência artificial, registros de patentes relacionados a veículos, e relatos de negociações com fabricantes.",
    "popularidade": "Alta (boato recorrente e de alto perfil)",
    "status": "Não Confirmado Oficialmente",
    "dataCriacao": "2025-11-03T15:09:00Z"
  }
    ],
    skipDuplicates: true,
  });

  console.log('Seed concluído!');
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
