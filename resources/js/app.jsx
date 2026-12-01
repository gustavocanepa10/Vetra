import { createInertiaApp } from '@inertiajs/react';
import '../css/app.css';


createInertiaApp({
    pages: {
        path: './Pages',
        extension: ['.tsx', '.jsx'],
        lazy: true,
        transform: (name, page) => name.replace('/', '-'),
    },
})
