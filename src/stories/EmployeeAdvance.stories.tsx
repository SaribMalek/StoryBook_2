import type { Meta, StoryObj } from '@storybook/react';
import { EmployeeAdvanceList } from '@/components/pages/EmployeeAdvanceList';
import { EmployeeAdvanceForm } from '@/components/pages/EmployeeAdvanceForm';

const meta = {
    title: 'Pages/Employee Advance',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <EmployeeAdvanceList />,
};

export const DetailPayload: StoryObj = {
    render: () => <EmployeeAdvanceForm />,
};

export const NewAdvancePayload: StoryObj = {
    render: () => <EmployeeAdvanceForm isNew={true} />,
};
