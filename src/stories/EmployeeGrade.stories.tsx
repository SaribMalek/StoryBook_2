import type { Meta, StoryObj } from '@storybook/react';
import { EmployeeGradeList } from '@/components/pages/EmployeeGradeList';
import { EmployeeGradeForm } from '@/components/pages/EmployeeGradeForm';

const meta = {
    title: 'Pages/Employee Grade',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <EmployeeGradeList />,
};

export const DetailPayload: StoryObj = {
    render: () => <EmployeeGradeForm />,
};

export const NewGradePayload: StoryObj = {
    render: () => <EmployeeGradeForm isNew={true} />,
};
