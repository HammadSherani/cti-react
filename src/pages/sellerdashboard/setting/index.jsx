import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import Card from '@/components/ui/Card';

import ChangePassword from './change-password';
import Personal from './personal';
import Bank from './bank';
import Shop from './shop';
import Attachments from './attachments';
import { Icon } from '@iconify/react/dist/iconify.js';

const items = [
  {
    title: 'Personal',
    icon: 'heroicons-outline:user',
  },
  {
    title: 'Bank',
    icon: 'ant-design:bank-outlined',
  },
  {
    title: 'Store',
    icon: 'ic:baseline-store',
  },
  {
    title: 'Password',
    icon: 'carbon:password',
  },
  {
    title: 'Attachments',
    icon: 'iconoir:attachment',
  },
];

const Settings = () => {
  return (
    <Card bodyClass="px-4 py-6" title="Settings">
      <Tab.Group>
        <div className="grid grid-cols-12 md:gap-10">
          <div className="col-span-12">
            <Tab.List className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 mb-5 gap-2">
              {items.map((item, i) => (
                <Tab key={i} as={Fragment}>
                  {({ selected }) => (
                    <button
                      className={`w-full col-span-1 text-center text-base font-medium flex items-center justify-center gap-2 md:mb-4 capitalize ring-0 foucs:ring-0 focus:outline-none px-6 rounded-md py-3 transition duration-150
                        ${selected ? 'text-white bg-main ' : 'text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300'}
                      `}
                    >
                      <Icon icon={item.icon} width={18} />
                      {item.title}
                    </button>
                  )}
                </Tab>
              ))}
            </Tab.List>
          </div>
          <div className="col-span-12">
            <Tab.Panels>
              <Tab.Panel>
                <Personal />
              </Tab.Panel>
              <Tab.Panel>
                <Bank />
              </Tab.Panel>
              <Tab.Panel>
                <Shop />
              </Tab.Panel>
              <Tab.Panel>
                <ChangePassword />
              </Tab.Panel>
              <Tab.Panel>
                <Attachments />
              </Tab.Panel>
            </Tab.Panels>
          </div>
        </div>
      </Tab.Group>
    </Card>
  );
};

export default Settings;
