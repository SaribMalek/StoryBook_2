import type { Meta, StoryObj } from '@storybook/react';
import { EmployeeCheckinList } from '@/components/pages/EmployeeCheckinList';
import { EmployeeCheckinForm } from '@/components/pages/EmployeeCheckinForm';

const meta = {
    title: 'Pages/Employee Checkin',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <EmployeeCheckinList />,
};

export const DetailPayload: StoryObj = {
    render: () => <EmployeeCheckinForm />,
};

export const NewCheckinPayload: StoryObj = {
    render: () => <EmployeeCheckinForm isNew={true} />,
};
