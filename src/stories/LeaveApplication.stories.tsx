import type { Meta, StoryObj } from '@storybook/react';
import { LeaveApplicationList } from '@/components/pages/LeaveApplicationList';
import { LeaveApplicationForm } from '@/components/pages/LeaveApplicationForm';
import { LeaveApplicationDetail } from '@/components/pages/LeaveApplicationDetail';

const meta = {
    title: 'Pages/Leave Application',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const List: StoryObj = {
    render: () => <LeaveApplicationList />,
};

export const Form: StoryObj = {
    render: () => <LeaveApplicationForm />,
};

export const NewForm: StoryObj = {
    render: () => <LeaveApplicationForm isNew={true} />,
};

export const Detail: StoryObj = {
    render: () => <LeaveApplicationDetail />,
};
