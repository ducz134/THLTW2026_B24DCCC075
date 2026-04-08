// https://umijs.org/config/
import { defineConfig } from 'umi';
import defaultSettings from './defaultSettings';
import routes from './routes';

export default defineConfig({
    hash: true,
    antd: {},
    dva: {
        hmr: true,
    },
    // Thêm Mako vào đây
    // mako: {}, 
    layout: {
        locale: true,
        ...defaultSettings,
    },
    locale: {
        default: 'vi-VN',
        antd: true,
        baseNavigator: false,
    },
    dynamicImport: {
        loading: '@ant-design/pro-layout/es/PageLoading',
    },
    // Chú ý: IE11 là trình duyệt rất cũ, việc hỗ trợ nó khiến 
    // các thư viện hiện đại như es-toolkit dễ gây lỗi build
    targets: {
        ie: 11,
    },
    routes,
    theme: {
        'primary-color': defaultSettings.primaryColor,
        'border-radius-base': defaultSettings.borderRadiusBase,
    },
    esbuild: {},
    title: false,
    ignoreMomentLocale: true,
    manifest: {
        basePath: '/',
    },
    fastRefresh: {},

    // SỬA LỖI TẠI ĐÂY:
    nodeModulesTransform: {
        type: 'none', 
    },
    // Ép Umi biên dịch các thư viện sử dụng cú pháp JS mới (?. hoặc ??)
    extraBabelIncludes: [
        'es-toolkit',
        'recharts',
    ],

    // Vô hiệu hóa hoặc xóa webpack5 khi dùng mako để tránh xung đột
    // webpack5: {}, 
    exportStatic: {},
    define: Object.entries(process.env).reduce((result, [key, value]) => {
        if (key && key.startsWith('APP_CONFIG_')) {
            return {
                ...result,
                [key]: value,
            };
        }
        return result;
    }, {}),
});