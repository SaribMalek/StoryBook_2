import type { Meta, StoryObj } from '@storybook/react';
import { LeaveApplicationList } from '@/components/pages/LeaveApplicationList';
import { LeaveApplicationForm } from '@/components/pages/LeaveApplicationForm';

const meta = {
    title: 'Pages/Leave Application',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const ListPayload: StoryObj = {
    render: () => <LeaveApplicationList />,
};

export const DetailPayload: StoryObj = {
    render: () => <LeaveApplicationForm />,
};

export const NewLeavePayload: StoryObj = {
    render: () => <LeaveApplicationForm isNew={true} />,
};
