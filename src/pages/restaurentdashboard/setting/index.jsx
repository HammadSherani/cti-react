import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import Card from '@/components/ui/Card';

import ChangePassword from './change-password';
import Personal from './personal';
import Bank from './bank';
import FeaturesAndFacilities from './featureAndFacility';
import Attachments from './attachments';
import { Icon } from '@iconify/react/dist/iconify.js';
import Restaurant from './restaurant';
import WorkingHours from './working-hours';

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
    title: 'Restaurant',
    icon: 'ic:outline-restaurant-menu',
  },
  {
    title: 'Working Hours',
    icon: 'mingcute:hours-line',
  },
  {
    title: 'Features And Facilities',
    icon: 'octicon:checklist-16',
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
    <Card bodyClass="p-4 md:p-6" title="Settings">
      <Tab.Group>
        <div className="grid grid-cols-12 md:gap-10 ">
          <div className="lg:col-span-3 md:col-span-5 col-span-12 relative">
            <Tab.List className="grid md:grid-cols-1 mb-5 gap-2 sticky top-24">
              {items.map((item, i) => (
                <Tab key={i} as={Fragment}>
                  {({ selected }) => (
                    <button
                      className={`w-full col-span-1 text-start text-sm font-medium flex md:justify-normal justify-center items-center gap-2 md:mb-4 last:mb-0 capitalize ring-0 foucs:ring-0 focus:outline-none px-2 md:px-6 rounded-md py-1 md:py-2 transition duration-150
            ${selected ? 'text-white bg-main ' : 'text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300'}
          `}
                    >
                      <Icon icon={item.icon} width={17} />
                      {item.title}
                    </button>
                  )}
                </Tab>
              ))}
            </Tab.List>
          </div>
          <div className="lg:col-span-9 md:col-span-7 col-span-12">
            <Tab.Panels>
              <Tab.Panel>
                <Personal />
              </Tab.Panel>
              <Tab.Panel>
                <Bank />
              </Tab.Panel>
              <Tab.Panel>
                <Restaurant />
              </Tab.Panel>
              <Tab.Panel>
                <WorkingHours />
              </Tab.Panel>
              <Tab.Panel>
                <FeaturesAndFacilities />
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
