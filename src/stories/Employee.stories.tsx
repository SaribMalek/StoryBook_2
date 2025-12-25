import type { Meta, StoryObj } from '@storybook/react';
import { EmployeeList } from '@/components/pages/EmployeeList';
import { EmployeeForm } from '@/components/pages/EmployeeForm';

const meta = {
    title: 'Pages/Employee',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <EmployeeList />,
};

export const DetailPayload: StoryObj = {
    render: () => <EmployeeForm />,
};

export const NewEmployeeOverviewPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="overview" />,
};

export const NewEmployeeJoiningPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="joining" />,
};

export const NewEmployeeAddressPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="contacts" />,
};

export const NewEmployeeAttendancePayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="attendance & leaves" />,
};

export const NewEmployeeSalaryPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="salary" />,
};

export const NewEmployeePersonalDetailsPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="personal details" />,
};

export const NewEmployeeProfilePayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="profile" />,
};

export const NewEmployeeExitPayload: StoryObj = {
    render: () => <EmployeeForm isNew={true} activeTab="employee exit" />,
};
