import { Accordion, AccordionTab } from 'primereact/accordion';
import { faqs } from '../../../constant/contants';

const FaqSection = () => {
  return (
    <Accordion activeIndex={0} className=" w-full gap-2 grid">
      {faqs.map((item, index) => (
        <AccordionTab
          pt={{ headerAction: { className: 'px-3 py-4 sm:p-6 flex items-start' }, headerIcon: { className: 'w-3 sm:w-4 h-3 sm:h-4' } }}
          key={index}
          headerClassName="md:text-lg text-sm"
          header={item.question}
        >
          <p className="m-0 md:text-lg text-xs">{item.answer}</p>
        </AccordionTab>
      ))}
    </Accordion>
  );
};

export default FaqSection;
