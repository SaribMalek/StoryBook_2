import type { Meta, StoryObj } from '@storybook/react';
import { FrappeLogin } from '@/components/pages/FrappeLogin';
import { FrappeCloudLogin } from '@/components/pages/FrappeCloudLogin';

import { FrappeForgotPassword } from '@/components/pages/FrappeForgotPassword';

const meta = {
    title: 'Pages/Auth',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;

export const FrappeLoginPayload: StoryObj = {
    render: () => <FrappeLogin />,
};

export const FrappeForgotPasswordPayload: StoryObj = {
    render: () => <FrappeForgotPassword />,
};

export const FrappeCloudLoginPayload: StoryObj = {
    render: () => <FrappeCloudLogin />,
};
