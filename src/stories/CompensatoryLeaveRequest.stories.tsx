import type { Meta, StoryObj } from '@storybook/react';
import { CompensatoryLeaveRequestList } from '@/components/pages/CompensatoryLeaveRequestList';
import { CompensatoryLeaveRequestForm } from '@/components/pages/CompensatoryLeaveRequestForm';

const meta = {
    title: 'Pages/Compensatory Leave Request',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const List: StoryObj = {
    render: () => <CompensatoryLeaveRequestList />,
};

export const NewForm: StoryObj = {
    render: () => <CompensatoryLeaveRequestForm />,
};
