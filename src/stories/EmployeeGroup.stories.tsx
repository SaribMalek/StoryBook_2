import type { Meta, StoryObj } from '@storybook/react';
import { EmployeeGroupList } from '@/components/pages/EmployeeGroupList';
import { EmployeeGroupForm } from '@/components/pages/EmployeeGroupForm';

const meta = {
    title: 'Pages/Employee Group',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <EmployeeGroupList />,
};

export const DetailPayload: StoryObj = {
    render: () => <EmployeeGroupForm />,
};

export const NewGroupPayload: StoryObj = {
    render: () => <EmployeeGroupForm isNew={true} />,
};
