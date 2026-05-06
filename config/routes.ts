export default [
    {
        path: '/user',
        layout: false,
        routes: [
            {
                path: '/user/login',
                layout: false,
                name: 'login',
                component: './user/Login',
            },
            {
                path: '/user',
                redirect: '/user/login',
            },
        ],
    },

    ///////////////////////////////////
    // DEFAULT MENU
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: './TrangChu',
        icon: 'HomeOutlined',
    },
    {
        path: '/gioi-thieu',
        name: 'About',
        component: './TienIch/GioiThieu',
        hideInMenu: true,
    },
    {
        path: '/random-user',
        name: 'RandomUser',
        component: './RandomUser',
        icon: 'ArrowsAltOutlined',
    },
    {
        path: '/todo-list',
        name: 'TodoList',
        icon: 'OrderedListOutlined',
        component: './TodoList',
    },

    ///////////////////////////////////
    // BÀI THỰC HÀNH 01
    {
        path: '/bai-thuc-hanh-01',
        name: 'Bài Thực Hành 01',
        icon: 'EditOutlined',
        routes: [
            {
                path: '/bai-thuc-hanh-01/bai-1',
                name: 'Bài 1: Đoán số',
                component: './BaiThucHanh01/Bai1',
            },
            {
                path: '/bai-thuc-hanh-01/bai-2',
                name: 'Bài 2: Tiến độ học tập',
                component: './BaiThucHanh01/Bai2',
            },
        ],
    },

    ///////////////////////////////////
    // BÀI THỰC HÀNH 02
    {
        path: '/bai-thuc-hanh-02',
        name: 'Bài Thực Hành 02',
        icon: 'CodeOutlined',
        routes: [
            {
                path: '/bai-thuc-hanh-02/bai-1',
                name: 'Bài 1: Oẳn Tù Tì',
                component: './BaiThucHanh02/Bai1',
            },
            {
                path: '/bai-thuc-hanh-02/bai-2',
                name: 'Bài 2: Ngân hàng câu hỏi',
                component: './BaiThucHanh02/Bai2',
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 03
    {
        path: '/bai-thuc-hanh-03',
        name: 'Bài Thực Hành 03',
        icon: 'ScheduleOutlined',
        routes: [
            {
                path: '/bai-thuc-hanh-03/bai-1',
                name: 'Bài 1: Quản lý Nhân viên & Dịch vụ',
                component: './BaiThucHanh03/Bai1',
            },
            {
                path: '/bai-thuc-hanh-03/bai-2',
                name: 'Bài 2: Quản lý Lịch hẹn',
                component: './BaiThucHanh03/Bai2',
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 04
    {
        path: '/bai-thuc-hanh-04',
        name: 'Bài Thực Hành 04',
        icon: 'SolutionOutlined', 
        routes: [
            {
                path: '/bai-thuc-hanh-04/bai-1',
                name: 'Bài 1: Quản lý Sổ gốc',
                component: './BaiThucHanh04', 
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 05
    {
        path: '/bai-thuc-hanh-05',
        name: 'Bài Thực Hành 05',
        icon: 'ProjectOutlined', 
        routes: [
            {
                path: '/bai-thuc-hanh-05/bai-1',
                name: 'Bài 1: Quản lý Du lịch',
                component: './BaiThucHanh05', 
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 06 
    {
        path: '/bai-thuc-hanh-06',
        name: 'Bài Thực Hành 06',
        icon: 'LayoutOutlined', 
        routes: [
            {
                path: '/bai-thuc-hanh-06/bai-1',
                name: 'Bài 1: [Tên bài tập 06]',
                component: './BaiThucHanh06', 
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 07 (ỨNG DỤNG BLOG)
    {
        path: '/bai-thuc-hanh-07',
        name: 'Bài Thực Hành 07',
        icon: 'ReadOutlined', 
        routes: [
            {
                path: '/bai-thuc-hanh-07/home',
                name: 'Trang chủ Blog',
                component: './BaiThucHanh07/Home', 
            },
            {
                path: '/bai-thuc-hanh-07/quan-ly-bai-viet',
                name: 'Quản lý bài viết',
                component: './BaiThucHanh07/ManagePosts', 
            },
            {
                path: '/bai-thuc-hanh-07/quan-ly-the',
                name: 'Quản lý thẻ',
                component: './BaiThucHanh07/ManageTags', 
            },
            {
                path: '/bai-thuc-hanh-07/post/:slug',
                name: 'Chi tiết bài viết',
                component: './BaiThucHanh07/PostDetail', 
                hideInMenu: true, 
            },
        ],
    },

    //////////////////////////////////////////
    // KIỂM TRA GIỮA KÌ
    {
        path: '/kiem-tra-giua-ki',
        name: 'Kiểm Tra Giữa Kì',
        icon: 'FileProtectOutlined',
        routes: [
            {
                path: '/kiem-tra-giua-ki/quan-ly-don-hang',
                name: 'Quản lý Đơn hàng',
                component: './KiemTraGiuaKi', 
            },
        ],
    },

    //////////////////////////////////////////
    // BÀI THỰC HÀNH 09 (MỚI THÊM)
    {
        path: '/bai-thuc-hanh-09',
        name: 'Bài Thực Hành 09',
        icon: 'AppstoreOutlined',
        routes: [
            {
                path: '/bai-thuc-hanh-09/quan-ly-cong-viec',
                name: 'Quản lý công việc',
                component: './BaiThucHanh09', 
            },
        ],
    },

    //////////////////////////////////////////
    // HỆ THỐNG
    {
        path: '/notification',
        routes: [
            {
                path: './subscribe',
                exact: true,
                component: './ThongBao/Subscribe',
            },
            {
                path: './check',
                exact: true,
                component: './ThongBao/Check',
            },
            {
                path: './',
                exact: true,
                component: './ThongBao/NotifOneSignal',
            },
        ],
        layout: false,
        hideInMenu: true,
    },
    {
        path: '/',
        redirect: '/dashboard',
    },
    {
        path: '/403',
        component: './exception/403/403Page',
        layout: false,
    },
    {
        path: '/hold-on',
        component: './exception/DangCapNhat',
        layout: false,
    },
    {
        component: './exception/404',
    },
];