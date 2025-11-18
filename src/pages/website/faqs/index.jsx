import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { faqs } from '../../../constant/contants';

const buttons = [{ name: 'Products' }, { name: 'Shop' }, { name: 'Items' }];

const Faqs = () => {
  return (
    <div className="container  dark:bg-gray-900 py-8 px-4 rounded-md sm:py-16 lg:px-6 my-8">
      <h2 className="mb-8 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Frequently asked questions</h2>
      <Tab.Group>
        <Tab.List className="lg:space-x-8 md:space-x-4 space-x-2 flex  mb-4">
          {buttons.map((item) => (
            <Tab as={Fragment} key={item.name}>
              {({ selected }) => (
                <button
                  className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${selected ? 'text-main before:w-full' : 'text-slate-500 before:w-0 dark:text-slate-300'
                    }`}
                >
                  {item.name}
                </button>
              )}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="w-full">
          <Tab.Panel>
            <div className="grid pt-8 text-left border-t border-gray-200 md:gap-16 dark:border-gray-700 ">
              <Accordion activeIndex={0} className=" w-full gap-2 grid ">
                {faqs.map((item, index) => (
                  <AccordionTab key={index} headerClassName="md:text-lg text-sm" header={item.question}>
                    <p className="m-0 md:text-lg text-xs">{item.answer}</p>
                  </AccordionTab>
                ))}
              </Accordion>
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid pt-8 text-left border-t border-gray-200 md:gap-16 dark:border-gray-700 ">
              <Accordion activeIndex={0} className=" w-full gap-2 grid ">
                {faqs.map((item, index) => (
                  <AccordionTab key={index} headerClassName="md:text-lg text-sm" header={item.question}>
                    <p className="m-0 md:text-lg text-xs">{item.answer}</p>
                  </AccordionTab>
                ))}
              </Accordion>
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid pt-8 text-left border-t border-gray-200 md:gap-16 dark:border-gray-700 ">
              <Accordion activeIndex={0} className=" w-full gap-2 grid ">
                {faqs.map((item, index) => (
                  <AccordionTab key={index} headerClassName="md:text-lg text-sm" header={item.question}>
                    <p className="m-0 md:text-lg text-xs">{item.answer}</p>
                  </AccordionTab>
                ))}
              </Accordion>
            </div>
          </Tab.Panel>
          <Tab.Panel>
            <div className="grid pt-8 text-left border-t border-gray-200 md:gap-16 dark:border-gray-700 ">
              <Accordion activeIndex={0} className=" w-full gap-2 grid ">
                {faqs.map((item, index) => (
                  <AccordionTab key={index} headerClassName="md:text-lg text-sm" header={item.question}>
                    <p className="m-0 md:text-lg text-xs">{item.answer}</p>
                  </AccordionTab>
                ))}
              </Accordion>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
};

export default Faqs;
