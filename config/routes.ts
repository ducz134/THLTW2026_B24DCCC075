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
                component: './BaiThucHanh02/Bai1', // Đổi về ./ cho an toàn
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