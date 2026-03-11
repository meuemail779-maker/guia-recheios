/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight, AlertTriangle } from "lucide-react";

const COLORS = {
  bgPink: "#FADADD", // Rosa claro
  textBrown: "#3E2723", // Marrom escuro
  accentPink: "#FF1493", // Rosa choque para botões
  darkBrown: "#2D1B18", // Marrom ainda mais escuro para seções
  lightPink: "#FFF0F5", // Rosa muito claro
};

const BUY_LINK = "https://pay.kirvano.com/558ff843-ac29-4a2f-b08a-c583ff9da66a";

const PulsatingButton = ({ children, className = "", large = false }: { children: ReactNode, className?: string, large?: boolean }) => (
  <motion.a
    href={BUY_LINK}
    target="_blank"
    rel="noopener noreferrer"
    animate={{ scale: [1, 1.05, 1] }}
    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
    className={`inline-flex items-center justify-center font-bold rounded-full shadow-xl transition-colors ${
      large ? "px-10 py-6 text-xl md:text-2xl" : "px-8 py-4 text-lg"
    } bg-[#3E2723] text-white hover:bg-[#2D1B18] ${className}`}
  >
    {children}
  </motion.a>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-[#3E2723] selection:text-white" style={{ backgroundColor: COLORS.bgPink, color: COLORS.textBrown }}>
      
      {/* HEADER ALERT */}
      <div className="bg-[#FFF0F5] py-2 px-4 text-center border-b border-[#3E2723]/10">
        <p className="text-xs md:text-sm font-medium flex items-center justify-center gap-2">
          <AlertTriangle size={14} className="text-amber-600" />
          ⚠️ Atenção Confeiteira: Você está a um passo de transformar sua produção.
        </p>
      </div>

      {/* HERO SECTION */}
      <header className="pt-12 pb-16 px-6 text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tighter"
        >
          Recheios lucrativos <br />
          <span className="text-[#FF1493]">Sem Fogo</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl font-medium mb-10 opacity-90"
        >
          O Recheio Frio que não tem risco de passar do ponto, dura até 30 dias na geladeira e vai multiplicar o seu lucro.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-2xl mb-12 aspect-video max-w-3xl mx-auto bg-black"
        >
          <video 
            src="/recheio.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            Seu navegador não suporta o elemento de vídeo.
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </motion.div>

        <PulsatingButton>
          👉 SIM! QUERO ACESSAR O GUIA AGORA POR APENAS R$ 17,00
        </PulsatingButton>
        
        <p className="mt-4 text-sm opacity-70 flex items-center justify-center gap-2">
          <ShieldCheck size={16} /> Compra 100% Segura - Acesso Imediato
        </p>
      </header>

      {/* SECTION 2: PAIN & SOLUTION */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Você ainda sofre com isso na cozinha?</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-4">
              {[
                "Horas em pé com a barriga no fogão quente.",
                "Gasto absurdo de gás de cozinha (que diminui seu lucro).",
                "Medo de queimar o fundo da panela ou perder o ponto do doce.",
                "Recheios que açucaram ou estragam rápido demais."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
                  <XCircle className="text-red-500 shrink-0 mt-1" size={20} />
                  <p className="font-medium text-red-900">{item}</p>
                </div>
              ))}
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="/imagem 2.png" 
                alt="Foto 2 - Bolo de pote cremoso" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold mb-4">Isso acaba hoje.</p>
            <p className="text-xl opacity-90">
              Apresento a você o <span className="font-bold">Guia de Recheios Doces Sem Fogo</span>: praticidade, economia e sabor premium.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: BENEFITS */}
      <section className="bg-[#3E2723] text-[#FADADD] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 uppercase tracking-tight">
            🍫 Por que essa técnica vai transformar suas vendas?
          </h2>
          
          <div className="grid gap-6 mb-16">
            {[
              { title: "Economia Extrema (Zero Gás)", desc: "Como não vai ao fogo, você não gasta 1 centavo de gás de cozinha. Seu lucro vai lá para cima!" },
              { title: "Rendimento Absurdo", desc: "Uma única receita rende até 3 QUILOS de recheio." },
              { title: "Preparo Vapt-Vupt", desc: "Tudo pronto e perfeito em exatos 15 minutinhos." },
              { title: "Zero Risco de Errar", desc: "Não tem como passar do ponto, não tem como queimar. É só misturar com a técnica certa e pronto!" },
              { title: "Validade Estendida", desc: "Pode ficar guardado por até 30 DIAS na geladeira sem perder a cremosidade ou açucarar. Produza em grande quantidade e tenha paz!" }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <CheckCircle2 className="text-[#FF1493] shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-1 text-white">{benefit.title}</h3>
                  <p className="opacity-80">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <PulsatingButton className="bg-[#FF1493] hover:bg-[#D1117B]">
              👉 QUERO MULTIPLICAR MEUS LUCROS POR SÓ R$ 17,00
            </PulsatingButton>
          </div>
        </div>
      </section>

      {/* SECTION 4: VERSATILITY */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">🍰 De Recheios a Coberturas</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Com o nosso guia, você fará recheios que servem para rechear, cobrir e complementar perfeitamente:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
            {["Bolos de Pote", "Copos da Felicidade", "Ovos de Colher", "Trufas e Bombons", "Bolos de Festa"].map((item, i) => (
              <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-[#3E2723]/10 font-bold text-sm">
                {item}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <img src="/imagem 3.jpg" alt="Foto 3 - Ovo de colher" className="rounded-2xl shadow-lg aspect-square object-cover" referrerPolicy="no-referrer" />
            <img src="/imagem 4.jpg" alt="Foto 4 - Trufa aberta" className="rounded-2xl shadow-lg aspect-square object-cover" referrerPolicy="no-referrer" />
            <img src="/imagem 5.jpg" alt="Foto 5 - Copo da felicidade" className="rounded-2xl shadow-lg aspect-square object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* SECTION: WHAT YOU WILL RECEIVE */}
      <section className="bg-[#FFF0F5] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">O que você vai receber</h2>
          <div className="grid gap-4">
            {[
              "A receita secreta do recheio sem fogo + dicas secretas",
              "Como fazer os sabores campeões de venda (que vendem no mesmo dia)",
              "Como precificar seus produtos de forma correta para obter o lucro desejado",
              "Como vender todos os dias e vender no atacado",
              "Como armazenar da melhor forma para conservar a qualidade do seu produto",
              "Um plano diário de 7 dias para quem está começando do 0 já ter suas primeiras vendas em 7 dias"
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#3E2723]/5"
              >
                <div className="bg-[#3E2723] text-white rounded-full p-1 shrink-0">
                  <CheckCircle2 size={18} />
                </div>
                <p className="font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OFFER */}
      <section className="bg-white py-20 px-6 border-y-4 border-[#3E2723]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Normalmente, eu poderia cobrar R$ 67,00 por esse conhecimento...</h2>
          <p className="text-lg mb-8">
            Mas eu quero que você comece a lucrar HOJE. Por isso, preparei uma oferta exclusiva e por tempo limitadíssimo:
          </p>
          
          <div className="bg-[#FADADD] p-10 rounded-3xl border-2 border-dashed border-[#3E2723] mb-10">
            <p className="text-xl line-through opacity-60 mb-2">De: R$ 67,00</p>
            <p className="text-2xl font-bold mb-2">Por apenas:</p>
            <p className="text-6xl md:text-8xl font-black text-[#3E2723] mb-4">R$ 17,00</p>
            <p className="text-sm font-bold uppercase tracking-widest text-[#FF1493]">
              (Isso é menos que o preço de um lanche para aprender a lucrar o mês todo!)
            </p>
          </div>

          <p className="text-red-600 font-bold mb-10 flex items-center justify-center gap-2">
            <AlertTriangle size={20} /> ⚠️ Atenção: Esse valor é promocional e válido SÓ HOJE.
          </p>

          <PulsatingButton large className="w-full md:w-auto">
            COMPRAR AGORA POR APENAS R$ 17,00
          </PulsatingButton>
        </div>
      </section>

      {/* SECTION 6: GUARANTEE */}
      <section className="bg-[#3E2723] text-white py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <ShieldCheck size={64} className="mx-auto mb-6 text-[#FF1493]" />
          <h2 className="text-3xl font-bold mb-4">🛡 Risco Zero!</h2>
          <p className="text-lg opacity-80">
            Sua satisfação é nossa prioridade. Se em até 7 dias você não estiver satisfeita com o conteúdo, devolvemos seu investimento sem perguntas.
          </p>
        </div>
      </section>

      {/* FOOTER & LAST CALL */}
      <footer className="py-20 px-6 text-center bg-[#FADADD]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Você tem duas escolhas agora:</h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-left mb-12">
            <div className="p-6 bg-white/50 rounded-2xl border border-black/5">
              <p className="opacity-70 mb-2">Opção 1:</p>
              <p className="font-medium">Continuar perdendo horas no fogão quente, gastando seu gás caro e rezando para não errar o ponto do doce...</p>
            </div>
            <div className="p-6 bg-[#3E2723] text-white rounded-2xl shadow-xl">
              <p className="opacity-70 mb-2">Opção 2:</p>
              <p className="font-bold">Investir somente 17 reais e começar a lucrar muito de dentro da sua casa de forma fácil e rápida</p>
            </div>
          </div>

          <p className="text-xl font-bold mb-10">A escolha inteligente está a um clique de distância.</p>

          <PulsatingButton className="bg-[#FF1493] hover:bg-[#D1117B]">
            QUERO O GUIA DE RECHEIOS SEM FOGO AGORA!
          </PulsatingButton>

          <div className="mt-20 pt-10 border-t border-[#3E2723]/10 text-xs opacity-60 space-y-2">
            <p>© 2026 Guia de Recheios Sem Fogo. Todos os direitos reservados.</p>
            <div className="flex justify-center gap-4">
              <a href="#" className="hover:underline">Termos de Uso</a>
              <a href="#" className="hover:underline">Políticas de Privacidade</a>
            </div>
            <p className="max-w-xl mx-auto">Este site não faz parte do Google ou do Facebook. Além disso, este site NÃO é endossado pelo Google ou Facebook de nenhuma maneira.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
