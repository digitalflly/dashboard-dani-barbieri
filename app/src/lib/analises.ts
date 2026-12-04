// ============================================================
// Análises detalhadas exibidas na aba Audiência (seção
// "Detalhamento de análises"). Cada análise tem um resumo
// legível (+ detalhes) e o PDF original para download.
// ============================================================

export interface AnaliseSecao {
  h: string
  p?: string
  itens?: string[]
}
export interface Analise {
  id: string
  titulo: string
  subtitulo: string
  meta: string
  pdf: string // link do PDF na pasta do Google Drive (aberto "qualquer pessoa com o link")
  resumo: AnaliseSecao[]
}

export const ANALISES: Analise[] = [
  {
    id: 'tese-trafego-pago-2',
    titulo: 'A tese do tráfego pago 2.0',
    subtitulo: 'Atualização com novembro completo',
    meta: 'Análise de dados · 04/12/2026 · seguidores 01/10–29/11 · aplicações 24/09–04/12',
    pdf: 'https://drive.google.com/file/d/1Li3ZbCPhc5YwHKRp0m0xwMwPsBNGf9rN/view',
    resumo: [
      {
        h: 'O que mudou desde a 1.0',
        p: 'Mesmo método da versão 1.0, agora com novembro completo (866 seguidores no mês, contra 727) e 40 aplicações novas. Os números da 1.0 foram reproduzidos antes da atualização. Três novidades: o pago separado por tipo de campanha, o custo por MQL de cada campanha e o status das recomendações da 1.0.',
      },
      {
        h: 'Etapa 1 — Seguidores',
        p: 'Em 60 dias (01/10 a 29/11), a taxa de qualificadas ficou em 42,1% no não pago (IC 33,3–50,8%) e 34,3% no pago (IC 28,1–40,6%), praticamente igual à 1.0. Controlando por tendência e dia da semana, a participação de pago não tem efeito (0,037 negativo, p=0,62). No agregado, o pago não piora a base.',
      },
      {
        h: 'Novo: o pago por tipo de campanha',
        p: 'As campanhas de lead trazem seguidores tão qualificados quanto o não pago (40,3% contra 39,2%) e só 13,7% sem identificação. A campanha de perfil/engajamento traz 26,5% de qualificadas (diferença ainda direcional, p=0,16) e 54,1% sem identificação (diferença significativa, p<0,001).',
      },
      {
        h: 'Por que novembro caiu',
        p: 'A queda de qualificadas entre outubro (39,5%) e novembro (33,8%) passou a ser significativa (p=0,012). Até 09/11 a qualidade ficou em torno de 39%. Em 10/11 a verba de lead foi reduzida, a campanha de perfil chegou a 50% dos follows e as qualificadas caíram para cerca de 27%, sem recuperar até o fim do mês. Perfis sem biografia dobraram (5,4% para 11,7%).',
      },
      {
        h: 'Etapa 2 — Aplicação e custo por MQL',
        p: '424 aplicantes, 421 pagos. Profissão do ICP 74,3%, faturamento ≥ R$ 15 mil 10,7%, MQL real 6,9% (29 pessoas). Custo médio por MQL de R$ 569: 00 [Semelhantes] R$ 305, Aplicação 13/07 R$ 343, 00 [Dentistas] R$ 420 (maior taxa, 14,3%). [Qualificados] 10/26 tem o lead mais barato e nenhum MQL em 56 aplicantes (R$ 1.310).',
      },
      {
        h: 'Veredito 2.0',
        p: 'A leitura da 1.0 se confirma: o pago não traz seguidores piores no agregado e o gargalo da aplicação é o faturamento. A 2.0 mostra que o pago não é um bloco só — a campanha de perfil traz mais perfis indeterminados — e que a queda de novembro começou quando a verba de lead foi cortada e a campanha de perfil ganhou peso.',
      },
      {
        h: 'Recomendações',
        itens: [
          'Pausar [Leads] [Qualificados] 10/26 (seguiu ativa depois da 1.0: +R$ 294, 13 aplicantes, nenhum MQL) e mover a verba para 00 [Semelhantes] e 00 [Dentistas].',
          'Repor a verba das campanhas de lead: são a única fonte de MQL e trazem seguidores com qualidade igual à do não pago.',
          'Tratar a campanha de perfil como alcance e avaliá-la pelo % de qualificadas dos seguidores que gera, não pelo custo por seguidor.',
          'Manter o filtro de faturamento mais cedo no funil: dois em cada três aplicantes declaram até R$ 8 mil.',
          'Acompanhar o custo por MQL por campanha todo mês (média R$ 569; de R$ 305 a nenhum MQL).',
          'Coletar a biografia dos seguidores de agosto e setembro para ampliar a janela.',
        ],
      },
      {
        h: 'Ressalvas',
        itens: [
          'A separação por tipo de campanha usa os follows que o Meta atribui a cada campanha, limitados ao total do dia.',
          'As 40 aplicações depois da 1.0 são poucas para afirmar mudança de tendência.',
          'Faturamento é autodeclarado; a Etapa 2 é de uma população autosselecionada (quem aplicou).',
        ],
      },
    ],
  },
  {
    id: 'tese-trafego-pago',
    titulo: 'A tese do tráfego pago',
    subtitulo: 'O pago traz leads desqualificados?',
    meta: 'Análise de dados · 21/11/2026 · seguidores 01/10–18/11 · aplicações 24/09–19/11',
    pdf: 'https://drive.google.com/file/d/1b9M0srqJWBPdKcYo9e3LXbVG3buMANqf/view',
    resumo: [
      {
        h: 'A tese',
        p: 'A hipótese da equipe era que o tráfego pago estaria trazendo pessoas menos alinhadas à base e ao funil. A análise testa isso com dados (não com percepção), em duas frentes: inferência no nível do dia (seguidores) e ground-truth por pessoa (formulários de aplicação, que trazem profissão, faturamento e origem).',
      },
      {
        h: 'Etapa 1 — Seguidores (inferência no nível do dia)',
        p: 'Regressão ecológica em 49 dias de out/nov estimando a taxa de MQL por origem: Não pago 41,7% (IC 32,6–50,8%) e Pago 34,9% (IC 27,7–42,8%). Os intervalos se sobrepõem — resultado indicativo, não conclusivo. Na regressão controlada por tendência e dia da semana, o efeito do pago caiu para 0,035 negativo (p=0,70), ou seja, perdeu relevância. No nível dos seguidores a hipótese não se sustenta: a intensidade de pago não prevê queda de qualidade.',
      },
      {
        h: 'Qualidade por profissão da base',
        p: 'Reclassificando a base por @ + biografia em 4 categorias (validação com 85% de concordância, 92% de precisão, 87% de cobertura): gente comprovadamente de fora do nicho é só ~3% (3,4% em out, 3,3% em nov). "É do ramo" soma 71,0% (out) e 56,9% (nov). O tráfego não traz a profissão errada — o que cresce em novembro são perfis sem profissão declarada na bio (indeterminados), não gente errada.',
      },
      {
        h: 'Etapa 2 — Aplicação (ground-truth por pessoa)',
        p: 'Dos 384 aplicantes, 381 vieram de tráfego pago e 3 de orgânico (sem grupo de comparação orgânico). Por pessoa: Profissão do ICP 74,5%, Faturamento ≥ R$ 15 mil 11,0%, MQL real (os dois) 7,1%. A profissão está certa na maioria; o faturamento não — 65,9% dos pagos declaram até R$ 8 mil. O gargalo aparece no faturamento, não no perfil.',
      },
      {
        h: 'Veredito',
        p: 'A hipótese está parcialmente correta, mas o eixo é outro. O problema não está na origem (o funil é todo pago, não há orgânico "melhor" para comparar) nem na profissão (apenas ~3% fora do nicho). As duas etapas convergem: os seguidores não pioram com o pago, e a aplicação mostra que o gargalo real é o tier de faturamento.',
      },
      {
        h: 'Recomendações',
        itens: [
          'Não cortar o pago — a profissão está certa e não há orgânico para substituir; cortar verba reduz volume sem corrigir a causa.',
          'Qualificar por faturamento, não por origem: criativo e segmentação que falem com quem já fatura mais, e faturamento mais cedo no funil como filtro.',
          'Revisar a campanha [Qualificados] 10/26 (pior resultado) e migrar verba para as campanhas de Semelhantes (melhor mistura de faturamento).',
          'Trocar o KPI de leads: acompanhar MQL real por campanha (profissão + faturamento), não só volume ou custo por lead.',
          'Fechar a atribuição por pessoa: padronizar UTM nos formulários para leitura direta de origem.',
          'Ampliar a janela de dados: rodar a mesma análise para agosto e setembro aumenta a base e dá mais segurança estatística.',
        ],
      },
      {
        h: 'Ressalvas',
        itens: [
          'Faturamento é autodeclarado; profissionais em início de carreira tendem a subdeclarar, então os tiers valem como ordem de grandeza.',
          'O número de casos por campanha é modesto, então diferenças entre campanhas são direcionais.',
          'A profissão foi classificada por texto livre com palavras-chave, validada em 85% — boa, mas não perfeita.',
          'Etapa 1 é inferência no nível do dia; Etapa 2 é ground-truth por pessoa, porém de uma população autosselecionada (quem aplicou).',
        ],
      },
    ],
  },
]
