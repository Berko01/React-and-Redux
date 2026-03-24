import Accordion, { AccordionItem } from '../components/Accordion'

const AccordionPage = () => {
  return (
    <div className="flex items-center justify-center min-h-full p-8">
      <div className="flex flex-col gap-4 bg-white border border-gray-100 rounded-2xl shadow-sm p-10 w-full max-w-lg">
        <h1 className="text-[1.1rem] font-semibold text-gray-800">Accordion</h1>

        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Single (varsayılan)</h2>
        <Accordion>
          <AccordionItem title="React nedir?" defaultOpen>
            React, kullanıcı arayüzleri oluşturmak için Meta tarafından geliştirilen
            açık kaynaklı bir JavaScript kütüphanesidir.
          </AccordionItem>
          <AccordionItem title="Component nedir?">
            Component'ler, UI'ı bağımsız ve yeniden kullanılabilir parçalara bölen
            yapı taşlarıdır.
          </AccordionItem>
          <AccordionItem title="Props ne işe yarar?">
            Props, parent component'ten child component'e veri aktarmak için
            kullanılan salt okunur değerlerdir.
          </AccordionItem>
        </Accordion>

        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Multiple (allowMultiple)</h2>
        <Accordion allowMultiple>
          <AccordionItem title="Tailwind CSS nedir?" defaultOpen>
            Utility-first bir CSS framework'üdür. Hazır class'larla hızlıca
            stil uygulamanı sağlar.
          </AccordionItem>
          <AccordionItem title="classnames paketi ne işe yarar?" defaultOpen>
            Koşullu olarak class birleştirmeyi kolaylaştıran küçük bir
            JavaScript yardımcı kütüphanesidir.
          </AccordionItem>
          <AccordionItem title="Vite nedir?">
            Modern web projeleri için son derece hızlı bir build aracı ve
            geliştirme sunucusudur.
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

export default AccordionPage
