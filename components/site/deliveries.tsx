import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import { DeliveriesGallery, type Delivery } from './projects-gallery'

const topazioDeliveries: Delivery[] = [
  {
    presentation: 'topazio',
    title: 'Estruturação da Estratégia de Risco Transacional no YNIO',
    category: 'Inteligência Transacional | Estratégia Antifraude',
    summary: 'Estruturei, com os times parceiros, uma estratégia baseada em dados que classifica clientes em três níveis de risco e aplica regras de bloqueio específicas.',
    context: 'O motor YNIO havia sido implantado pouco antes da minha entrada, com regras predominantemente em modo de alerta e alta volumetria de ocorrências e falsos positivos.',
    challenge: 'Compreender o funcionamento do motor, estruturar dados transacionais e desenvolver uma estratégia mais aderente ao comportamento dos clientes.',
    participation: 'Aprofundei meu conhecimento técnico e funcional do YNIO e conduzi análises do comportamento transacional com base em tabelas estruturadas no Data Lake, construídas em conjunto com o time de Dados. Articulei requisitos com Produtos, Dados e Tecnologia, conectando as soluções aos objetivos do negócio.',
    solution: [
      'Desenvolvi critérios analíticos para classificar clientes em três níveis de risco.',
      'Defini critérios e parâmetros para regras específicas de cada nível, com base em padrões observados nos dados.',
      'Estruturei estratégias de bloqueio diferenciadas por perfil de risco.',
    ],
    delivery: 'Estratégia de decisão antifraude baseada em segmentação de risco e regras específicas no YNIO.',
    results: [
      'Implementação de uma estratégia de prevenção baseada em dados, com três níveis de risco e regras de bloqueio próprias para cada grupo.',
      'A classificação passou a ser utilizada diariamente como parte da estratégia de decisão antifraude.',
    ],
    technologies: ['YNIO', 'Data Lake'],
    competencies: ['Inteligência transacional', 'Segmentação de risco', 'Análise de dados', 'Estratégia antifraude', 'Gestão de stakeholders', 'Articulação multidisciplinar'],
  },
  {
    presentation: 'topazio',
    title: 'Integração e Otimização da Estratégia Antifraude na AllowMe',
    category: 'Integração Tecnológica | Análise Comportamental | Prevenção a Fraudes',
    summary: 'Participei da integração de eventos de login e revisei regras e cenários para tornar a análise antifraude mais aderente ao uso dos canais digitais.',
    context: 'As regras padrão da AllowMe para eventos não financeiros tinham baixa efetividade: mais de 90% dos eventos sinalizados eram falsos positivos. Também era necessário integrar os eventos de login dos canais digitais.',
    challenge: 'Disponibilizar os eventos de login para análise e evoluir regras de alerta e bloqueio a partir dos padrões de utilização dos usuários.',
    participation: 'Estudei a plataforma, sua documentação técnica e as especificações de integração. Participei da integração dos eventos de login e conduzi a virada de chave para disponibilizá-los à análise antifraude. Também articulei agendas técnicas e funcionais com Produtos, Canais e fornecedores, acompanhando validações e encaminhamentos.',
    solution: [
      'Avaliei regras e cenários existentes e analisei comportamentos dos usuários e perfis de utilização dos produtos e canais.',
      'Revisei e parametrizei regras com base nos padrões identificados nas análises.',
      'Evoluí estratégias de alerta e bloqueio para aproximar as decisões dos comportamentos suspeitos.',
    ],
    delivery: 'Integração dos eventos de login à AllowMe e evolução das regras antifraude para os canais digitais.',
    results: [
      'Após os ajustes e a integração, os eventos sinalizados passaram a representar menos de 1% do volume total de logins. Esse indicador é a proporção de eventos sinalizados em relação ao total de logins, não uma taxa de falsos positivos.',
      'As regras de bloqueio passaram a atuar na identificação e contenção de eventos suspeitos.',
      'Os critérios das regras ficaram mais aderentes aos padrões legítimos de utilização dos canais digitais.',
      'A ferramenta evoluiu para apoiar a prevenção, além da geração de alertas.',
    ],
    technologies: ['AllowMe', 'APIs', 'Canais digitais'],
    competencies: ['Integração de sistemas', 'Documentação técnica', 'Análise comportamental', 'Parametrização de regras', 'Gestão de stakeholders', 'Prevenção a fraudes digitais'],
  },
  {
    presentation: 'topazio',
    status: 'Em andamento',
    title: 'Integração de Dados do CPQD ao Data Lake',
    category: 'Integração de Dados | Arquitetura | Gestão de Iniciativas',
    summary: 'Conduzo os alinhamentos entre o CPQD e as equipes internas para estruturar a integração dos dados ao ambiente analítico do banco.',
    context: 'A iniciativa busca ampliar a disponibilidade de dados fornecidos pelo CPQD para uso em análises e estratégias de prevenção a fraudes.',
    challenge: 'Alinhar requisitos e possibilidades de integração com o fornecedor e as equipes internas, considerando arquitetura e segurança da informação.',
    participation: 'Mapeei necessidades com o time responsável pelo Data Lake e conduzi agendas técnicas com o CPQD. Articulei os requisitos de arquitetura e segurança da informação com Infraestrutura, Sustentação e Segurança, coordenando alinhamentos entre o fornecedor e as áreas internas e acompanhando encaminhamentos.',
    solution: [
      'Identifiquei necessidades de integração junto ao time responsável pelo Data Lake.',
      'Conduzi agendas com o CPQD para alinhar requisitos e possibilidades de integração.',
      'Articulei as equipes internas envolvidas e acompanhei os encaminhamentos técnicos necessários.',
    ],
    delivery: 'Iniciativa em andamento para viabilizar a disponibilização dos dados do CPQD no ambiente analítico do banco.',
    results: [
      'A iniciativa está em andamento; ainda não há resultados operacionais concluídos a relatar.',
      'A condução conecta fornecedor, arquitetura, infraestrutura, segurança e engenharia de dados para estruturar as condições necessárias à integração.',
    ],
    technologies: ['CPQD', 'Data Lake'],
    competencies: ['Gestão de iniciativas', 'Integração de dados', 'Arquitetura de soluções', 'Gestão de stakeholders', 'Articulação técnica', 'Relacionamento com fornecedores'],
  },
  {
    presentation: 'topazio',
    title: 'Inteligência Estatística e Evolução das Estratégias Antifraude',
    category: 'Estatística Aplicada | Inteligência Transacional | Business Intelligence',
    summary: 'Desenvolvi estudos estatísticos e um dashboard para comparar cenários e apoiar decisões sobre limites de PIX e TED e a evolução de estratégias antifraude.',
    context: 'Era necessário compreender o comportamento transacional dos clientes, identificar padrões de movimentação e subsidiar decisões sobre limites de PIX e TED e estratégias antifraude.',
    challenge: 'Construir uma análise que representasse melhor a distribuição dos valores e permitisse comparar cenários por perfil de cliente, período e tipo de dia.',
    participation: 'Preparei bases transacionais e conduzi estudos estatísticos, avaliei diferentes referências de distribuição e organizei matrizes de limites por cenários. Desenvolvi um dashboard em Power BI para consulta e comparação dos resultados e articulei as análises com as necessidades da gestão e das áreas envolvidas.',
    solution: [
      'Estruturei bases transacionais utilizando SQL e Oracle.',
      'Avaliei a mediana e incorporei os percentis P75, P90 e P95 para ampliar a análise da distribuição dos valores.',
      'Segmentei os estudos por Pessoa Física e Jurídica, período diurno e noturno, e dias úteis e não úteis.',
      'Construí matrizes de limites para as combinações de cenários e comparei alternativas.',
      'Desenvolvi um dashboard em Power BI para explorar resultados e comparar matrizes.',
    ],
    delivery: 'Metodologia estatística para avaliação de limites transacionais e dashboard analítico para consulta e comparação de cenários.',
    results: [
      'Disponibilizei uma ferramenta analítica para consulta e comparação das matrizes de limites.',
      'Os estudos subsidiam decisões gerenciais sobre limites de PIX e TED e outros aspectos da gestão de limites.',
      'A abordagem analítica também apoia a definição de perfis de clientes e a recalibração de estratégias dos motores antifraude.',
    ],
    technologies: ['SQL', 'Oracle', 'Power BI'],
    competencies: ['Estatística aplicada', 'Análise exploratória', 'Inteligência transacional', 'Segmentação de clientes', 'Modelagem analítica', 'SQL', 'Oracle', 'Power BI'],
  },
]

const sicrediDeliveries: Delivery[] = [
  {
    title: 'Estruturação de Dados Analíticos para Prevenção a Fraudes',
    category: 'Data Analytics | Engenharia e Preparação de Dados',
    summary: 'Estruturei visões analíticas na camada Silver do Databricks, relacionando informações transacionais e registros de ocorrências de fraudes para consumo analítico.',
    context: 'O time consumia diretamente dados da camada Bronze, fazendo consultas pontuais e reconstruindo relacionamentos entre tabelas conforme cada análise. Com a reorganização dos indicadores de prevenção, surgiu a necessidade de uma camada intermediária estruturada.',
    challenge: 'Organizar dados de diferentes fontes e construir relacionamentos consistentes para disponibilizar informações tratadas ao consumo analítico.',
    participation: 'Desenvolvi diretamente as consultas SQL, identifiquei as tabelas relevantes, construí os relacionamentos entre ocorrências de fraudes e informações transacionais e estruturei as visões da camada Silver. Minha contribuição aos indicadores foi indireta: disponibilizei dados organizados como insumo para sua evolução, sem desenvolvê-los diretamente.',
    solution: [
      'Tratei dados brutos provenientes da camada Bronze.',
      'Desenvolvi consultas SQL e identifiquei as tabelas relevantes para as análises.',
      'Relacionei tabelas de controle de ocorrências de fraudes com informações transacionais.',
      'Estruturei visões analíticas na camada Silver para uso posterior na camada Gold.',
    ],
    delivery: 'Criei uma estrutura intermediária de dados tratados e relacionados, com maior padronização para consumo analítico.',
    results: [
      'Reduzi a necessidade de consultas pontuais diretamente na camada Bronze.',
      'Evitei reconstruir individualmente os relacionamentos entre tabelas a cada análise.',
      'Disponibilizei dados mais organizados para consumo analítico.',
      'Forneci insumos para apoiar a evolução e reorganização dos indicadores de prevenção a fraudes; não fui responsável pelo desenvolvimento direto desses indicadores.',
    ],
    technologies: ['Databricks', 'SQL', 'Bronze, Silver e Gold', 'Modelagem de dados'],
  },
  {
    title: 'Inteligência de Ocorrências e Monitoramento de Tipologias',
    category: 'Data Analytics | Integração de APIs | Inteligência Operacional',
    summary: 'Desenvolvi um fluxo automatizado de integração com o Jira, enriquecimento de informações e visões analíticas para apoiar a identificação de novas tipologias de fraude.',
    context: 'O time de tratamento precisava acompanhar tempestivamente casos específicos registrados no Jira, principalmente para identificar novas tipologias. A alta volumetria de chamados dificultava localizar os casos relevantes na fila geral.',
    challenge: 'Extrair informações específicas dos chamados, enriquecê-las com dados internos e disponibilizar visões direcionadas aos times de monitoramento e tratamento.',
    participation: 'Desenvolvi o fluxo de integração com a API de Forms do Jira usando Python e Databricks. Também estruturei o processamento e a busca de informações internas para enriquecer os chamados e preparar as visões para consumo.',
    solution: [
      'Integrei com a API de Forms do Jira.',
      'Desenvolvi um Job no Databricks e usei Python para extrair os dados.',
      'Consultei informações internas para enriquecer os chamados.',
      'Organizei e disponibilizei visões analíticas para os times envolvidos.',
    ],
    delivery: 'Implementei um processo automatizado de coleta, enriquecimento e disponibilização de informações sobre ocorrências relevantes registradas no Jira.',
    results: [
      'Ampliei a visibilidade das ocorrências relevantes e agilizei a identificação de novas tipologias.',
      'Ajudei a direcionar os casos selecionados pelo time de monitoramento ao time de tratamento.',
      'Os insumos permitiram ao monitoramento avaliar e ajustar regras do motor antifraude com mais tempestividade. Não fui responsável pela criação ou alteração dessas regras.',
    ],
    technologies: ['Python', 'Databricks Jobs', 'API do Jira', 'SQL', 'Preparação de dados'],
  },
  {
    title: 'Automação de Limpeza e Redistribuição de Filas',
    category: 'Python | RPA | Automação de Processos',
    summary: 'Desenvolvi uma automação em Python e Selenium para identificar e movimentar alertas nas filas de monitoramento, reduzindo atividades manuais recorrentes.',
    context: 'A operação precisava identificar alertas com SLA superior a 24 horas e direcioná-los às filas correspondentes. A movimentação era feita manualmente em uma volumetria média superior a 1.500 alertas.',
    challenge: 'O volume exigia um esforço operacional recorrente, e o processo manual anterior tinha duração estimada de uma a duas horas.',
    participation: 'Desenvolvi o script em Python e Selenium, incluindo a navegação pela ferramenta e a movimentação dos alertas elegíveis.',
    solution: [
      'Automatizei o login e a navegação pelas filas de alertas.',
      'Identifiquei alertas com SLA superior a 24 horas.',
      'Movimentei os alertas elegíveis para as filas correspondentes.',
    ],
    delivery: 'Automatizei parcialmente a identificação e redistribuição de alertas. O script era acionado manualmente todos os dias e abrangia apenas determinadas filas.',
    results: [
      'A automação processava uma volumetria média superior a 1.500 alertas.',
      'Aumentou a agilidade e a padronização na movimentação dos alertas elegíveis.',
      'O processo manual anterior durava aproximadamente uma a duas horas; esse valor é uma estimativa, não uma economia líquida comprovada.',
      'Não há indicadores consolidados de redução de alertas vencidos ou de melhoria efetiva de SLA. A solução não evoluiu após minha saída do Sicredi.',
    ],
    technologies: ['Python', 'Selenium', 'Automação de interfaces (RPA)'],
  },
  {
    title: 'Automação de Consultas Preventivas no Onboarding',
    category: 'Fraud Intelligence | Integração de Dados | Automação',
    summary: 'Desenvolvi um fluxo no Databricks para consultar novos clientes na API da R6 e correlacionar estatísticas do DICT já disponíveis internamente, encaminhando os resultados às equipes responsáveis.',
    context: 'O fluxo de Onboarding não consultava informações da Resolução BCB nº 6 (R6) nem do DICT durante a abertura de contas. A demanda surgiu para aprimorar controles preventivos e identificar possíveis apontamentos de fraude ou golpes associados a novos clientes.',
    challenge: 'Consultar novos clientes, combinar dados internos do DICT com consultas externas à R6 e disponibilizar os resultados às equipes responsáveis.',
    participation: 'Desenvolvi o fluxo automatizado no Databricks, integrei com a API da R6, correlacionei os resultados com dados internos do DICT e estruturei o envio automático das informações.',
    solution: [
      'Consultei no Databricks a tabela de abertura de novas contas e identifiquei os CPFs dos novos clientes.',
      'Correlacionei os registros com estatísticas do DICT existentes em uma tabela interna do Databricks.',
      'Consultei os CPFs na API da R6 e consolidei os dados das fontes.',
      'Gerei e-mails automáticos com os resultados para os times de Onboarding e Recebimento Ilícito.',
    ],
    delivery: 'Implementei um Job no Databricks que combina dados internos e consultas externas à R6, consolida as informações e as distribui às equipes responsáveis. A API utilizada era a da R6; os dados do DICT vinham de uma tabela já existente no Databricks.',
    results: [
      'Ampliei a disponibilidade de informações sobre possíveis apontamentos de fraude e golpes durante o onboarding.',
      'Disponibilizei os resultados de forma estruturada aos times de Onboarding e Recebimento Ilícito.',
      'Não há indicadores quantitativos ou casos específicos documentados. A automação não bloqueava contas nem decidia aprovações.',
    ],
    technologies: ['Databricks', 'Databricks Jobs', 'Python', 'API R6', 'SQL', 'Correlação de dados'],
  },
]

const sicrediResponsibilities = [
  'Investigação de comportamentos e padrões transacionais suspeitos.',
  'Desenvolvimento de estudos e análises utilizando SQL e Oracle.',
  'Construção e aprimoramento de análises para identificar cenários suspeitos.',
  'Desenvolvimento de soluções de automação para otimizar processos.',
  'Uso do Databricks para processamento, tratamento e organização de dados.',
  'Participação em iniciativas de melhoria dos processos de prevenção a fraudes.',
]

const topazioResponsibilities = [
  'Análise e investigação de comportamentos transacionais suspeitos, identificando padrões e oportunidades de aprimoramento das estratégias antifraude.',
  'Desenvolvimento, revisão e parametrização de regras de prevenção a fraudes nos motores de decisão.',
  'Condução de estudos analíticos e estatísticos para subsidiar decisões de negócio e estratégias de gerenciamento de riscos.',
  'Articulação com áreas de Produtos, Canais, Dados, Tecnologia e fornecedores para viabilizar iniciativas e evoluções das soluções antifraude.',
  'Gestão autônoma das próprias iniciativas, incluindo planejamento, organização de agendas, acompanhamento de atividades, alinhamento de prioridades e monitoramento de encaminhamentos, em consonância com a gerência.',
  'Tradução de necessidades do negócio em requisitos analíticos, técnicos e operacionais.',
]

export function Deliveries() {
  return <section id="entregas" className="scroll-mt-24 border-y border-border bg-secondary/20 py-24 md:py-32">
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading
        eyebrow="Entregas"
        title="Dados, tecnologia e negócio aplicados a problemas reais"
        description="Experiências organizadas por empresa, com destaque para minha participação e para as soluções que apoiaram prevenção a fraudes, inteligência operacional e eficiência de processos."
      />

      <div className="mt-14 space-y-8">
        <Reveal as="article" className="rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10">
          <CompanyHeading name="Banco Topázio S.A." role="Analista de Prevenção a Fraudes Sênior" period="2025 – Atual" description="Atuação em inteligência transacional, estratégia antifraude e estudos analíticos, conectando áreas de negócio, tecnologia e fornecedores para evoluir soluções de prevenção." />
          <div className="mt-8 border-t border-border pt-6">
            <InfoBlock title="Responsabilidades">
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{topazioResponsibilities.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden="true" />{item}</li>)}</ul>
            </InfoBlock>
          </div>
          <div className="mt-10 border-t border-border pt-8">
            <div className="mb-6"><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Banco Topázio · Estudos de caso</p><h3 className="mt-2 text-2xl font-semibold tracking-tight">Entregas</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">Selecione uma entrega para conhecer o contexto, minha atuação, as contribuições e as competências demonstradas.</p></div>
            <DeliveriesGallery deliveries={topazioDeliveries} />
          </div>
        </Reveal>

        <Reveal as="article" className="rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10">
          <CompanyHeading name="Sicredi" role="Analista de Prevenção a Fraudes N3" period="Novembro/2020 – Agosto/2025" description="Atuação em prevenção a fraudes, investigação de comportamentos transacionais e desenvolvimento de análises e soluções para aprimorar processos de monitoramento." />
          <div className="mt-8 border-t border-border pt-6">
            <InfoBlock title="Responsabilidades">
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{sicrediResponsibilities.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-brand" aria-hidden="true" />{item}</li>)}</ul>
            </InfoBlock>
          </div>
          <div className="mt-10 border-t border-border pt-8">
            <div className="mb-6"><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Sicredi · Estudos de caso</p><h3 className="mt-2 text-2xl font-semibold tracking-tight">Entregas</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">Selecione uma entrega para conhecer o contexto, minha participação, a solução e os resultados documentados.</p></div>
            <DeliveriesGallery deliveries={sicrediDeliveries} />
          </div>
        </Reveal>

        <Reveal as="article" className="rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-10">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Experiências anteriores</div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Uma trajetória que combina operação, análise e tecnologia</h3>
          <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-muted-foreground">A jornada profissional começou em segurança patrimonial e avançou para prevenção a fraudes, com aprofundamento em SQL, Power BI e Python, gestão de motores de fraude e iniciativas estratégicas apoiadas por dados e tecnologia.</p>
        </Reveal>
      </div>
    </div>
  </section>
}

function CompanyHeading({ name, role, period, description }: { name: string; role: string; period: string; description?: string }) {
  return <div>
    <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Experiência profissional</p><h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{name}</h3></div><span className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs text-muted-foreground">{period}</span></div>
    <p className="mt-3 text-base font-medium">{role}</p>
    {description && <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-muted-foreground">{description}</p>}
  </div>
}

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h4 className="mb-3 text-sm font-semibold text-foreground">{title}</h4><div className="text-sm leading-relaxed text-muted-foreground">{children}</div></div>
}
