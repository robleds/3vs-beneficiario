import React from 'react';
import { connect } from 'react-redux';
import { Modal, Button } from 'react-bootstrap';

class Disclaimer extends React.Component {
    render() {
        return (
            <React.Fragment>
                <main>

                    <Modal show={this.props.show} onHide={this.props.onClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>
                                TERMOS E CONDIÇÕES DE USO FIRMADOS ENTRE A 3VS E OS USUÁRIOS DA PLATAFORMA MARKET-PLACE 3VS
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <p>
                                Este instrumento, daqui em diante chamado “TERMOS DE USO”, serve ao mesmo tempo como: (i) Contrato de Licenciamento de Uso de Software entre a Terceira Via em Saúde Ltda, (doravante denominada “3VS”), com sede no Estado do Rio de Janeiro, à Rua do Passeio, 38, Torre 2, 15º andar, sala 1572, na cidade do Rio de Janeiro, bairro Centro, CEP 20.031-120, inscrita no CNPJ sob o no 26.808.778/0001-15; e o CLIENTE USUÁRIO, que decida utilizar o software desenvolvido pela 3VS; (ii) Termos de Uso para a utilização do software, pelos CLIENTES USUÁRIOS; e (iii) a Política de Privacidade, Armazenamento e Segurança de Dados da 3VS.  <br /> <br />
                                Pelos TERMOS DE USO são estabelecidas as condições gerais pelas quais o PRESTADOR DE SERVIÇO se obriga a utilizar o software a ele licenciado pela 3VS, o qual consiste nas funcionalidades oferecidas pelo conjunto da plataforma tecnológica da 3VS, isto é, aplicativo (“APP”), para smartphones e tablets e pelo site www.3VSvidaconectada.com.br (SITE), daqui em diante em conjunto chamados de “PLATAFORMA MARKET-PLACE 3VS”.  <br /> <br />
                                O TERMOS DE USO é o consenso integral e plenamente vinculante entre a 3VS, e o CLIENTE USUÁRIO, sendo o único documento a reger sua relação contratual, substituindo todos e quaisquer acordos e entendimentos, verbais ou escritos, mantidos anteriormente. A aceitação dos TERMOS DE USO é obrigatória para a utilização dos serviços prestados pela 3VS e a mera utilização da PLATAFORMA MARKET-PLACE 3VS implica a imediata concordância com todas as suas cláusulas, políticas e princípios. <br /> <br />
                                O TERMOS DE USO é mostrado ao “CLIENTE USUÁRIO”, e por ele necessariamente aceito quando do início do processo de instalação, cadastro e utilização da “PLATAFORMA MARKET-PLACE 3VS” e, dada sua publicidade, não há que se alegar desconhecimento das regras e obrigações criadas por meio deles. <br /> <br />
                                Toda e qualquer pessoa, física ou jurídica, que se cadastrar nesta PLATAFORMA MARKET-PLACE 3VS declara aceitar estes TERMOS DE USO. <br /> <br />
                                INFORMAMOS QUE O USUÁRIO DEVE ESTAR SEMPRE CIENTE E DE ACORDO COM AS DISPOSIÇÕES AQUI ESTIPULADAS AO UTILIZAR O SITE, FICANDO DESDE JÁ ESTABELCIDAS AS SEGUINTES PREMISSAS: (1) O SITE OFERECE GARANTIAS APENAS QUANTO AOS SERVIÇOS PRESTADOS PELA 3VS, NÃO SE RESPONSABILIZANDO PELA QUALIDADE OU ATENDIMENTO REALIZADO POR UM PROFISSIONAL ESPECÍFICO, TAMPOUCO A VERACIDADE DAS INFORMAÇÕES CONSTANTES DO SEU PERFIL; (2) O PRESENTE TERMO DE USO ESTABELECE OS LIMITES DA RESPONSABILIDADE DA 3VS ; (3) AO USAR O SITE, VOCÊ ASSUME DETERMINADAS RESPONSABILIDADES, EM CONFORMIDADE COM A LEGISLAÇÃO VIGENTE; (4) ESTES TERMOS PODEM VIR A SER MODIFICADOS, SEM AVISO PRÉVIO, CONFORME CRITÉRIOS ÚNICOS E EXCLUSIVOS DA 3VS.
                            </p>
                            

                            <h4>
                                1. DEFINIÇÕES
                            </h4>
                            <p>
                                Para os fins do presente TERMOS DE USO, sempre que empregadas com a redação abaixo, no singular ou plural, as expressões aqui determinadas deverão ser interpretadas observando-se as seguintes definições: <br /> <br />
                                APP: aplicativo voltado para equipamentos móveis responsável por permitir acesso à PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                3VS: representa a pessoa jurídica Terceira Via em Saúde Ltda , devidamente registrada na Junta Comercial do Rio de Janeiro, proprietária e licenciante da PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                CHARGEBACK: é o cancelamento de uma transação online, através da comunicação do CLIENTE USUÁRIO junto à sua operadora de seu cartão de crédito, alegando ausência de autorização, bem como não reconhecendo o valor referente ao serviço prestado pelo CLIENTE USUÁRIO. <br /> <br />
                                CLIENTE USUÁRIO: cliente , titular e seus dependentes, que adquire o acesso de uso à PLATAFORMA MARKET-PLACE 3VS . <br /> <br />
                                CONTRATO: significa o presente instrumento caracterizado como Contrato de Licenciamento de Software celebrado entre as PARTES. <br /> <br />
                                COOKIES: pequenos arquivos de texto transferidos e armazenados no computador ou dispositivo móvel do USUÁRIO CLIENTE, os quais podem coletar dados como data e horário de ingresso, histórico de navegação, preferências e nome do usuário, dentre outras informações. <br /> <br />
                                EVENTO MÉDICO: é o termo usado para se referir a consultas, exames, terapias, procedimentos médicos, terapêuticos, laboratoriais, cirúrgicos ou clínicos. <br /> <br />
                                EVENTOS MÉDICOS ADICIONAIS: é todo e qualquer complemento necessário a prestação do EVENTO MÉDICO; <br /> <br />
                                INTERNET: conjunto de redes de computadores que, espalhados por todas as regiões do planeta, conseguem trocar dados e mensagens utilizando um protocolo comum. <br /> <br />
                                MALWARE: programa de computador destinado a infiltrar-se em um sistema de computador alheio de forma ilícita, com o intuito de causar alguns danos, alterações ou roubo de informações (confidenciais ou não) <br /> <br />
                                PARTES: 3VS e CLIENTE USUÁRIO em conjunto. <br /> <br />
                                PLATAFORMA MARKET-PLACE 3VS: é o agrupamento de funções, serviços e facilidades disponíveis ao CLIENTE USUÁRIO através do sítio eletrônico da 3VS, incumbido do APP 3VS, para smartphones e tablets, e pelo SITE www.3vsvidaconectada.com.br, incluindo o vínculo entre o PRESTADOR DE SERVIÇO e o CLIENTE USUÁRIO objetivando a prestação de serviços de saúde do primeiro ao segundo. <br /> <br />
                                PRESTADOR DE SERVIÇO: pessoa física ou jurídica, podendo ser clínica(s) de saúde, laboratório(s), consultório(s) médico(s) e equipe de profissionais de saúde, todos devidamente regularizados para o exercício da profissão. <br /> <br />
                                SMS (SHORT MESSAGE SERVICE): serviço de mensagens de texto originadas e/ou recebidas de dispositivos móveis.
                            </p>
                            
                            
                            <h4>
                                2. SERVIÇOS PRESTADOS PELA 3VS
                            </h4>
                            <p>
                                Os serviços objeto do presente TERMO DE USO englobam aqueles ofertados na PLATAFORMA MARKET-PLACE 3VS, incluindo viabilizar o agendamento e o pagamento de EVENTOS   MEDICOS  particulares “online”, por parte do CLIENTE USUÁRIO junto ao PRESTADOR DE SERVIÇO, profissionais devidamente regularizados em seus respectivos Conselhos de Classe. <br /> <br />
                            </p>
                            
                            
                            <h4>
                                3. CADASTRO NA PLATAFORMA MARKET-PLACE 3VS
                            </h4>
                            <p>
                                Considera-se cadastro completo, para fins de disponibilização de horários médicos na PLATAFORMA MARKET-PLACE 3VS,por parte do CLIENTE USUÁRIO: (i) nome completo; (ii) sexo; (iii) data de nascimento; (iv) e-mail válido; (v) telefone válido e (vi) CPF. <br /> <br />
                                O CLIENTE USUÁRIO assume inteira responsabilidade pela veracidade e regularidade das informações e documentos apresentados, sob as penas da lei. <br /> <br />
                                Caso a 3VS decida checar a veracidade dos dados cadastrais de um CLIENTE USUÁRIO e se constate haver entre eles dados incorretos ou inverídicos, ou ainda caso o CLIENTE USUÁRIO se furte ou negue a enviar os documentos requeridos, a 3VS poderá bloquear seu acesso à PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                Nesta hipótese, a 3VS poderá, ainda, suspender temporariamente, ou cancelar definitivamente, o cadastro do CLIENTE USUÁRIO, sem prejuízo de outras medidas que entender necessárias e oportunas. <br /> <br />
                                Caso o CLIENTE USUÁRIO não corrija ou confirme as referidas informações no prazo máximo de 15 (quinze) dias corridos, contados da data de solicitação pela 3VS, esta reserva-se o direito de cancelar definitivamente o cadastro do CLIENTE USUÁRIO, impedindo o acesso à PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                O CLIENTE USUÁRIO, cujo cadastro tenha sido cancelado pela 3VS ou cujo acesso a PLATAFORMA MARKET-PLACE 3VS tenha sido suspenso ou impedido, não poderá realizar novo cadastro, salvo expressa concordância da 3VS. <br /> <br />
                                Em nenhuma hipótese será permitida a cessão, venda, aluguel ou outra forma de transferência do acesso à PLATAFORMA MARKET-PLACE 3VS. Também não se permitirá a criação de novos cadastros por pessoas cujos cadastros originais tenham sido cancelados por infrações às políticas da 3VS. <br /> <br />
                                Para se cadastrar na PLATAFORMA MARKET-PLACE 3VS é indispensável que o CLIENTE USUÁRIO tenha no mínimo 18 (dezoito) anos de idade completos ou declarar possuir autorização de seus responsáveis legais.  <br /> <br />
                                O CLIENTE USUÁRIO é integralmente responsável pelos dados de dependentes que venha a cadastrar na PLATAFORME MARKET-PLACE 3VS.
                            </p>
                            
                            
                            <h4>
                                4. INEXISTÊNCIA DE VÍNCULOS ENTRE A 3VS E O CLIENTE USUÁRIO
                            </h4>
                            <p>
                                O CLIENTE USUÁRIO reconhece que este TERMOS DE USO e o seu cadastro junto à 3VS não estabelecem qualquer tipo de vínculo societário, associativo ou cooperativo <br /> <br />
                                O CLIENTE USUÁRIO reconhece que estes TERMOS DE USO e o seu cadastro junto à 3VS não estabelecem qualquer tipo de vínculo empregatício com a 3VS, direta ou indiretamente
                            </p>
                            
                            
                            <h4>
                                5. RESPONSABILIDADES
                            </h4>
                            <p>
                                Quaisquer perdas, prejuízos ou danos decorrentes ou relativos aos serviços prestados pelo PRESTADOR DE SERVIÇO são de responsabilidade exclusiva deste. <br /> <br />
                                O CLIENTE USUÁRIO reconhece que a 3VS é isenta de qualquer dano ou prejuízo ao qual não tiver dado causa direta. <br /> <br />
                                A 3VS será ressarcida, direta ou indiretamente, de forma regressiva, pelo CLIENTE USUÁRIO que der causa ao dano ou prejuízo. <br /> <br />
                                O CLIENTE USUÁRIO reconhece que: <br /> <br />
                                A 3VS não realiza processo seletivo prévio de profissionais de saúde; <br /> <br />
                                A 3VS não fiscaliza as atividades ou a prestação dos serviços realizadas pelo PRESTADOR DE SERVIÇO; <br /> <br />
                                A 3VS não verifica as instalações do PRESTADOR DE SERVIÇO; <br /> <br />
                                A 3VS não está obrigado a realizar qualquer tipo de seleção de PRESTADOR DE SERVIÇO, nem a utilizar qualquer filtro, crivo, regulação ou controle dos PRESTADORES DE SERVIÇO, exceto pela conferência dos documentos eventualmente exigidos para o cadastro, embora possa implementar, a seu critério, procedimentos para a averiguação de fraudes praticadas pelos mesmos; <br /> <br />
                                A 3VS também não será responsabilizada: <br /> <br />
                                Pelos eventuais erros e inconsistências das informações oriundas de terceiros relativas ao geoposicionamento e aos mapas integrados à PLATAFORMA MARKET-PLACE 3VS; <br /> <br />
                                Pelo uso inadequado da PLATAFORMA MARKET-PLACE 3VS por qualquer CLIENTE USUÁRIO, nem pelos problemas, danos ou prejuízos deles decorrentes; <br /> <br />
                                Pelo atraso, cancelamento, falha ou por quaisquer problemas de comunicação entre o CLIENTE USUÁRIO e o PRESTDAOR DE SERVIÇOS; <br /> <br />
                                Pela não aceitação, ou cancelamento, de cadastramento do CLIENTE USUÁRIO junto a meios de pagamento administrados por terceiros; <br /> <br />
                                Pela participação do CLIENTE USUÁRIO em esquemas de fraude ou burla a este TERMOS DE USO; <br /> <br />
                                Pelas condutas abusivas ou dolosas por parte do CLIENTE USUÁRIO que gere ou possa gerar danos ou prejuízos, financeiros ou não, à 3VS ou a terceiros. <br /> <br />
                                Sem prejuízo de outras obrigações decorrentes destes TERMOS DE USO, o CLIENTE USUÁRIO obriga-se a: <br /> <br />
                                Responder pelo uso incorreto, indevido ou fraudulento da PLATAFORMA MARKET-PLACE 3VS; <br /> <br />
                                Possuir e manter em funcionamento regular os equipamentos técnicos e operacionais necessários para a utilização da PLATAFORMA MARKET-PLACE 3VS; <br /> <br />
                                Sem prejuízo de outras obrigações decorrentes destes TERMOS DE USO, a 3VS obriga-se a: <br /> <br />
                                Manter em funcionamento a PLATAFORMA MARKET-PLACE 3VS, na forma deste TERMOS DE USO; <br /> <br />
                                Tornar públicas, por canais adequados, eficientes e proporcionais, quaisquer alterações relevantes nestes TERMOS DE USO; <br /> <br />
                                Envidar os melhores esforços para evitar fraudes e aumentar a segurança dos dados pessoais dos CLIENTES USUÁRIOS e PRESTADORES DE SERVIÇOS.
                            </p>


                            <h4>
                                6. AGENDAMENTO, ATENDIMENTO DOS EVENTOS MÉDICOS, RESARCIMENTO E REAGENDAMENTO
                            </h4>
                            <p>
                                A 3VS não poderá intervir, nem será responsável, pelos resultados da relação do CLIENTE USUÁRIO com as empresas responsáveis pela gestão de pagamentos, uma vez que as mesmas administram suas operações independentemente da 3VS. <br /> <br />
                                A 3VS não pode garantir de forma nenhuma que os serviços prestados pelas empresas responsáveis pela gestão de pagamentos funcionarão livres de erros, interrupções, mal funcionamentos, atrasos ou outras imperfeições. <br /> <br />
                                A 3VS, em sua PLATAFORMA MARKET-PLACE 3VS, não oferecerá meios de remarcação de consultas, exames e terapias. <br /> <br />
                                Caso o CLIENTE USUÁRIO, por qualquer motivo, não possa comparecer à consulta, deverá entrar em contato diretamente com o PRESTADOR DE SERVIÇO e informá-lo de tal impossibilidade, com a maior antecedência possível. <br /> <br />
                                Na data do agendamento o CLIENTE USUÁRIO deverá comparecer ao PRESTADOR DE SERVIÇO  com antecedência ,munido de documento de identidade. <br /> <br />
                                A 3VS não será responsável pela disponibilidade ou não dos serviços prestados pelas empresas responsáveis pela gestão de pagamentos ou pela impossibilidade do uso do serviço. <br /> <br />
                                A 3VS não será responsabilizada pela falta do CLIENTE USUÁRIO (“no show”), sendo facultado ao PRESTADOR DE SERVIÇO o reagendamento ou mesmo o reembolso do valor do EVENTO MÉDICO agendado ao CLIENTE USUÁRIO. <br /> <br />
                                O CLIENTE USUÁRIO compromete-se a não cooptar o PRESTADOR DE SERVIÇO para pagamento fora da PLATAFORMA MARKET-PLACE 3VS sob intuito de fraudar a remuneração da 3VS. <br /> <br />
                                A forma de pagamento será sempre eleita pelo CLIENTE USUÁRIO, quando do agendamento do  EVENTO MÉDICO na PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                Caso da necessidade de pagamento de EVENTOS MÉDICOS adicionais ao previamente agendado pela PLATAFORMA MARKET-PLACE 3VS, no ato do atendimento no PRESTADOR DE SERVIÇO, o pagamento deverá ser realizado no próprio PRESTADOR DE SERVIÇO, exclusivamente por meio do uso da PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                O CLIENTE USUÁRIO é o único devedor do pagamento pelo serviço prestado pelo PRESTADOR DE SERVIÇO. <br /> <br />
                                O CLIENTE USUÁRIO se compromete a se cadastrar e aceitar os TERMOS DE USO das empresas especializadas em serviços financeiros que ofereçam o sistema eletrônico de pagamentos pela PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                Em caso de cancelamento do EVENTO MÉDICO por parte do PRESTADOR DE SERVIÇO, o CLIENTE USUÁRIO deverá entrar em contato com o PRESTADOR DE SERVIÇO para negociar um possível reagendamento do EVENTO MÉDICO previamente agendado.
                            </p>
                            
                            
                            <h4>
                                7. ACESSO A PLATAFORMA MARKET-PLACE 3VS
                            </h4>
                            <p>
                                Para utilizar a PLATAFORMA MARKET-PLACE 3VS e se conectar com o PRESTADOR DE SERVIÇO, o CLIENTE USUÁRIO deverá efetuar seu cadastro junto à 3VS, conforme item 3. <br /> <br />
                                O CLIENTE USUÁRIO é integralmente responsável pelo acesso de dependentes que venha a cadastrar na PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                O CLIENTE USUÁRIO acessará a PLATAFORMA MARKET-PLACE 3VS através de login e senha, comprometendo-se a não informar a terceiros esses dados, responsabilizando-se integralmente pelo uso que deles seja feito. <br /> <br />
                                O CLIENTE USUÁRIO compromete-se a notificar a 3VS imediatamente, e através de meio seguro, a respeito de qualquer acesso não autorizado de sua PLATAFORMA MARKET-PLACE 3VS, bem como o acesso não autorizado por terceiros.  <br /> <br />
                                O CLIENTE USUÁRIO será o único responsável pelas operações efetuadas, uma vez que o acesso só será possível mediante senha, cujo conhecimento é exclusivo deste.
                            </p>
                            
                            
                            <h4>
                                8. USO DA PLATAFORMA MARKET-PLACE 3VS PELO CLIENTE USUÁRIO
                            </h4>
                            <p>
                                O CLIENTE USUÁRIO é integralmente responsável pelo uso que seus dependentes venham a fazer na PLATAFORME MARKET-PLACE 3VS. <br /> <br />
                                Para utilizar a PLATAFORMA MARKET-PLACE 3VS é indispensável que o CLIENTE USUÁRIO tenha no mínimo 18 (dezoito) anos de idade completos ou declarar possuir autorização de seus responsáveis legais.  <br /> <br />
                                O CLIENTE USUÁRIO se compromete, sob as penas da lei, a utilizar a PLATAFORMA MARKET-PLACE 3VS apenas de maneira e para fins estritamente legais, legítimos e permitidos por este TERMOS DE USO. <br /> <br />
                                A 3VS se reserva o direito de analisar o perfil de cada USUÀRIO CLIENTE para a aceitar ou negar a proposta de  aquisição de produtos e /ou serviços ofertados na PLATAFORMA MARKETPLACE 3VS
                            </p>
                            
                            
                            <h4>
                                9. FRAUDES  E CHARGEBACK
                            </h4>
                            <p>
                                A 3VS não se responsabiliza por quaisquer condutas fraudulentas por parte de CLIENTE USUÁRIO, podendo inclusive impedir, em razão delas, seu acesso à PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                A 3VS poderá, ainda, agir judicial ou extrajudicialmente contra CLIENTE USUÁRIO envolvido em fraude; <br /> <br />
                                A utilização da PLATAFORMA MARKET-PLACE 3VS com o intuito de fraude por CLIENTE USUÁRIO resultará na obrigação de indenizar a 3VS por eventuais danos causados e será punível nos termos da legislação em vigor; <br /> <br />
                                A 3VS não possui qualquer ingerência sobre os CHARGEBACKS, legítimos ou não, realizados por um CLIENTE USUÁRIO. <br /> <br />
                                A 3VS não se responsabiliza pelos CHARGEBACKS eventualmente realizados por CLIENTE USUÁRIO, nem efetua pagamento ao CLIENTE USUÁRIO correspondente a valores perdidos em função dos referidos CHARGEBACKS.
                            </p>
                            
                            
                            <h4>
                                10. EVENTUAIS FALHAS DO APLICATIVO E DA LIMITAÇÃO DE RESPONSABILIDADE
                            </h4>
                            <p>
                                Quaisquer interrupções e indisponibilidades, como por exemplo casos fortuitos ou de força maior; ações danosas de terceiros que impeçam a prestação dos serviços ou a continuidade do PLATAFORMA MARKET-PLACE 3VS (hacker, vírus, etc.); manutenções técnicas periódicas; falta de energia elétrica; falhas nas redes de transmissão de dados; etc., que ocorram na PLATAFORMA MARKET-PLACE 3VS, quando ocasionadas por motivos técnicos ou operacionais, não possuem, por parte da 3VS, a garantia de continuidade e disponibilidade integral dos serviços, pelo que se deflui que a mesma não se responsabiliza por danos, prejuízos e/ou frustração de expectativas daí decorrentes. <br /> <br />
                                A 3VS se compromete a envidar os seus melhores esforços para mitigar eventuais interrupções e indisponibilidades da PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                Uma vez que o serviço da PLATAFORMA MARKET-PLACE 3VS é realizado no âmbito da internet, a 3VS não garante que o ambiente fora e dentro da PLATAFORMA MARKET-PLACE 3VS estejam completamente livres de vírus, códigos maliciosos ou outros componentes prejudiciais. Assim, a 3VS exime-se de qualquer responsabilidade decorrente de danos e prejuízos que possam decorrer da presença de vírus, códigos maliciosos ou outros componentes prejudiciais na PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                A 3VS empreenderá os melhores esforços quando constatado quaisquer elementos nocivos à PLATAFORMA MARKET-PLACE 3VS, executando as medidas corretivas necessárias. <br /> <br />
                                A 3VS exime-se de quaisquer responsabilidades por danos e prejuízos de qualquer natureza motivados por ações causadas por terceiros, por meio da sua PLATAFORMA MARKET-PLACE 3VS, configurando-se apenas como a provedora do ambiente virtual, ferramentas e tecnologias necessárias para o desenvolvimento dos serviços 3VS. <br /> <br />
                                A 3VS não responde pela qualidade dos serviços dos PRESTADORES DE SERVIÇO, não podendo ser responsabilizado pela qualidade dos serviços prestados, inclusive atrasos, uma vez que a PLATAFORMA MARKET-PLACE 3VS é um facilitador para agendamento e pagamento de EVENTOS MÉDICOS. <br /> <br />
                                A 3VS furta-se de qualquer responsabilidade na prestação de serviços de saúde pelo PRESTADOR DE SERVIÇO, em especial advindos de erro médico e má conduta profissional. <br /> <br />
                                A 3VS declara não participar na relação confidencial entre CLIENTE USUÁRIO e o PRESTADOR DE SERVIÇO, devendo estes serem responsáveis pelas interações entre si, em conformidade com os princípios de ética médica e relação confidencial entre estes. <br /> <br />
                                Além das responsabilidades expostas nestes TERMOS DE USO, a 3VS não confere qualquer garantia adicional ao CLIENTE USUÁRIO, limitando-se às aqui descritas. A 3VS não garante reembolsar, ressarcir, indenizar ou se responsabilizar por qualquer CLIENTE USUÁRIO a respeito de quaisquer outras disposições que não as aqui previstas originalmente. <br /> <br />
                                Aquele que causar prejuízo a outrem, por ação ou omissão, ou por não observar as condições previstas nestes termos  de uso e condições de serviços, ficará obrigado a pagar àquele que sofreu tal prejuízo uma indenização correspondente ao dano e/ou prejuízo causado e comprovado, na forma prevista nos artigos 186 e 927 do Código Civil.
                            </p>
                            
                            
                            <h4>
                                11. PROPRIEDADE INTELECTUAL DA 3VS SOBRE A PLATAFORMA MARKET-PLACE 3VS
                            </h4>
                            <p>
                                Observados o disposto nas Leis nº 9.279/96, 9.609/98 e 9.610/98, e sem prejuízo das demais normas relativas à proteção da propriedade intelectual, o CLIENTE USUÁRIO reconhece que a PLATAFORMA MARKET-PLACE 3VS, bem como todo o conteúdo disponível na PLATAFORMA MARKET-PLACE 3VS, como marcas, logotipos, textos, gráficos, fotografias, vídeos, conteúdo de áudio, telas, programas de computador, bancos de dados e arquivos de transmissão são de propriedade exclusiva da 3VS ou dos pertinentes terceiros licenciantes, conforme o caso. É proibida, sob as penas da lei e com engajamento da responsabilidade civil contratual e extracontratual do infrator, a sua cópia, reprodução, distribuição, transmissão, publicação, conexão ou qualquer outro tipo de modificação sem a prévia e expressa autorização da 3VS. <br /> <br />
                                O CLIENTE USUÁRIO reconhece que o download de qualquer conteúdo da PLATAFORMA MARKET-PLACE 3VS não lhe confere a propriedade sobre o respectivo conteúdo. Quaisquer marcas exibidas na PLATAFORMA MARKET-PLACE 3VS não devem ser consideradas como de domínio público e são de propriedade exclusiva da 3VS ou dos terceiros licenciantes.
                            </p>
                            
                            
                            <h4>
                                12. POLÍTICA DE PRIVACIDADE, ARMAZENAMENTO E SEGURANÇA DE DADOS PESSOAIS
                            </h4>
                            <p>
                                O CLIENTE USUÁRIO, tão logo tenha anuído com os presentes termos e condições de uso faculta a PLATAFORMA MARKET-PLACE 3VS, a seu exclusivo critério, armazenar todas as informações submetidas, inclusive todos os dados pessoais, como por exemplo de endereços de e-mail, endereços de IP (Internet Protocol); informações sobre a consulta, tais como data e horário de acesso; preço e local da consulta de saúde; dados da conta corrente e/ou dados bancários; acerca de assinaturas de newsletters e afins, sobre participações em campanhas; informações sobre respostas a pesquisas, seja de satisfação, ou não, dentre outras.  <br /> <br />
                                Para que se possa utilizar a PLATAFORMA MARKET-PLACE 3VS, o CLIENTE USUÁRIO autoriza a 3VS, a seu critério, a armazenar todas as informações submetidas, inclusive todos os dados pessoais, a exemplo de endereços de e-mail, endereços de IP (Internet Protocol), dados de tráfego, informações de data e horário de acesso, entre outras.  <br /> <br />
                                O CLIENTE USUÁRIO autoriza a 3VS a informar e/ou divulgar estes dados em caso de exigência legal ou se razoavelmente necessárias para: <br /> <br />
                                Cumprir com o devido processo legal; <br /> <br />
                                Fazer cumprir estes Termos de Uso; <br /> <br />
                                Para proteger os direitos de terceiros ou da própria 3VS e do CLIENTE USUÁRIO. <br /> <br />
                                É facultado à PLATAFORMA MARKET-PLACE 3VS a utilização de COOKIES, objetivando administrar as sessões de usuários e armazenar preferências, rastrear informações, dentre outros. Inclusive “cookies” poderão ser utilizados independentemente de cadastro do usuário na PLATAFORMA MARKET-PLACE 3VS. <br /> <br />
                                O usuário tem a opção de aceitar ou recusar o uso de cookies em seu computador, independente de cadastro na PLATAFORMA MARKET-PLACE 3VS, bastando configurar o seu navegador da forma que entender mais conveniente. <br /> <br />
                                É facultado à PLATAFORMA MARKET-PLACE 3VS conter links para sites de terceiros, os quais a 3VS não se responsabiliza pelo conteúdo ou pela segurança das informações do usuário, uma vez que possuem suas próprias políticas de privacidade, distintas da presente. <br /> <br />
                                À 3VS é facultada a contratação de empresas terceirizadas de propaganda para a divulgação de anúncios e afins, durante o acesso à PLATAFORMA MARKET-PLACE 3VS. Estas, por sua vez, estão aptas a coletar informações sobre as visitas de usuário à PLATAFORMA MARKET-PLACE 3VS, sob o escopo de analisá-los para fornecer anúncios (e afins) personalizados sobre bens e serviços que possam ser de interesse para o usuário. As informações armazenadas poderão ser utilizadas para: i) aplicação do presente termo e condições de uso; ii) acompanhamento das atividades do usuário para melhor administração da PLATAFORMA MARKET-PLACE 3VS, inclusive no gerenciamento de anúncios, publicações e afins; (iii) envio periódico de e-mails informativos, como por exemplo e-mail marketing; (iv) envio de material didático para o CLIENTE USUÁRIO; (v) acompanhar as atividades de navegação do CLIENTE USUÁRIO e utiliza-las em ofertas de produtos da 3VS ou de seus parceiros. <br /> <br />
                                A 3VS poderá, ainda, compartilhar informações coletadas com os prestadores de serviços terceirizados, no intuito de compreender melhor quais anúncios e serviços podem ser de interesse do usuário. <br /> <br />
                                Tais informações poderão ser retidas pelo período que convier à 3VS, a fim de que se realize o bom e fiel cumprimento de seus negócios, inclusive após o encerramento ou descadastramento da conta do CLIENTE USUÁRIO. <br /> <br />
                                A 3VS poderá armazenar informações estatísticas a respeito dos EVENTOS MÉDICOS agendados, podendo divulgá-las a terceiros, quando a ela, e somente ela, convier.  <br /> <br />
                                A 3VS não divulgará quaisquer informações pessoalmente identificáveis a respeito das consultas de saúde agendadas, respeitando o sigilo médico. <br /> <br />
                                A 3VS reserva-se o direito de utilizar o celular do CLIENTE USUÁRIO para enviar o “token” de validação de senha de cadastro; enviar lembretes de consultas via SMS, notificação por aplicativo, e e-mail; e compartilhá-lo com os PRESTADORES DE SERVIÇO com os quais o CLIENTE USUÁRIO tenha agendado EVENTOS MÉDICOS, para que estes possam entrar em contato quando necessário. <br /> <br />
                                O CLIENTE USUÁRIO desde já declara estar ciente que a 3VS não assume nenhuma responsabilidade em caso de roubo, perda, alteração ou uso indevido de suas informações pessoais. Suas informações cadastrais são protegidas por login e senha, para sua segurança e privacidade. O CLIENTE USUÁRIO deverá proteger tais dados contra a utilização indevida por terceiros. OS ATOS PRATICADOS APÓS SUA IDENTIFICAÇÃO, NA PLATAFORMA MARKET-PLACE 3VS, SERÃO CONSIDERADOS DE EXCLUSIVA RESPONSABILIDADE DO CLIENTE USUÁRIO. No desenvolvimento de atividades em que a troca de informações requer maior segurança, em razão da possível ação de hackers, spys, etc., a PLATAFORMA MARKET-PLACE 3VS utiliza sistema de criptografia para proteger os dados transmitidos.
                            </p>
                            
                            
                            <h4>
                                13. DISPOSIÇÕES GERAIS
                            </h4>
                            <p>
                                A disponibilização da PLATAFORMA MARKET-PLACE 3VS tem duração indeterminada, podendo ser suspensa ou interrompida a qualquer momento, independentemente de comunicado ou aviso prévio. <br /> <br />
                                Os pais ou os representantes legais do menor de idade ou incapaz responderão pelos atos por ele praticados na utilização da PLATAFORMA MARKET-PLACE 3VS, dentre os quais eventuais danos causados a terceiros, práticas de atos vedados pela lei e pelas disposições deste TERMO DE USO. <br /> <br />
                                A PLATAFORMA MARKET-PLACE 3VS se reserva o direito de modificar, incluir e/ou alterar, a qualquer momento e sem necessidade de notificação prévia, qualquer das disposições destes termos e condições de uso, políticas e/ou instruções, ao seu exclusivo critério. Quaisquer mudanças, inclusões e/ou alterações entrarão em vigor imediatamente após sua divulgação na PLATAFORMA MARKET-PLACE 3VS, não havendo necessidade de aceite prévio por parte dos usuários. <br /> <br />
                                A utilização contínua da PLATAFORMA MARKET-PLACE 3VS após a divulgação de eventuais mudanças, inclusões e/ou alterações, confirmará a aceitação destas pelo CLIENTE USUÁRIO e seus usuários. Portanto, o CLIENTE USUÁRIO se compromete, desde já, a rever estes termos e condições de uso e demais documentos aplicáveis, de tempos em tempos, de modo a verificar as disposições aplicáveis em vigor. <br /> <br />
                                A 3VS pode ceder este contrato a qualquer momento para qualquer matriz, subsidiária ou qualquer empresa afiliada, ou como parte da venda para fusão, incorporação, com ou outra transferência da nossa empresa para uma outra entidade. Colocaremos um aviso na PLATAFORMA MARKET-PLACE 3VS sobre qualquer mudança de propriedade para que o CLIENTE USUÁRIO tenha a oportunidade de interromper o uso da PLATAFORMA MARKET-PLACE 3VS ou cancelar o seu registro. O CLIENTE USUÁRIO não poderá ceder, transferir ou sublicenciar estes TERMOS DE USO. <br /> <br />
                                Se eventual determinação legal anular ou tornar ineficaz quaisquer das disposições do presente TERMO DE USO, permanecerão válidas as suas demais condições, salvo caso o efeito da referida determinação, a critério da 3VS, venha a afetar a viabilidade de manter a PLATAFORMA MARKET-PLACE 3VS e os serviços disponíveis. <br /> <br />
                                Este TERMO DE USO será considerado como tendo sido celebrado e deverá ser interpretado e executado de acordo com a legislação da República Federativa do Brasil, como aplicada aos contratos celebrados e executados inteiramente dentro do país. <br /> <br />
                                A 3VS NÃO FORNECE ACONSELHAMENTO MÉDICO. As informações que você obtiver ou receber na PLATAFORMA MARKET-PLACE 3VS, de seus empregados, prepostos, contratados, parceiros, patrocinadores, anunciantes ou licenciadores servem para fins informativos. NÃO USE O SITE PARA AS NECESSIDADES DE EMERGÊNCIA MÉDICA. Nós não recomendamos ou endossamos qualquer CLIENTE USUÁRIO e, tampouco indicamos procedimentos, ou outras informações que possam aparecer na PLATAFORMA MARKET–PLACE 3VS. Se você confiar em qualquer das informações fornecidas por terceiros, mesmo que por meio da PLATAFORMA MARKET-PLACE 3VS, você o faz exclusivamente por sua conta e risco. <br /> <br />
                                Fica eleito como foro competente para solucionar eventuais controvérsias decorrentes do presente contrato, o foro da comarca da cidade do Rio de Janeiro, Estado do Rio de Janeiro.
                            </p>


                        </Modal.Body>
                        <Modal.Footer>
                            <Button onClick={this.props.onAccepted} bsStyle="primary">DE ACORDO</Button>
                        </Modal.Footer>
                    </Modal>

                </main>
            </React.Fragment>
        )
    }
}

const mapStateToProps = state => ({

})

export default connect(mapStateToProps)(Disclaimer)