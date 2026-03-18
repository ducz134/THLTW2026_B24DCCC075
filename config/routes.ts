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

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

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
                component: '@/pages/BaiThucHanh02/Bai1',
            },
            {
                path: '/bai-thuc-hanh-02/bai-2',
                name: 'Bài 2: Ngân hàng câu hỏi',
                component: '@/pages/BaiThucHanh02/Bai2',
            },
        ],
    },
	//////////////////////////////////////////
// BÀI THỰC HÀNH 03
{
  path: '/bai-thuc-hanh-03',
  name: 'Bài Thực Hành 03',
  icon: 'ScheduleOutlined', // Bạn có thể đổi icon tùy ý
  routes: [
    {
      path: '/bai-thuc-hanh-03/bai-1',
      name: 'Bài 1: Quản lý Nhân viên & Dịch vụ',
      component: '@/pages/BaiThucHanh03/Bai1',
    },
    {
      path: '/bai-thuc-hanh-03/bai-2',
      name: 'Bài 2: Quản lý Lịch hẹn',
      component: '@/pages/BaiThucHanh03/Bai2',
    },
  ],
},

];