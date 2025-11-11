/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		fontFamily: {
  			yekan: [
  				'YekanBakh',
  				'sans-serif'
  			]
  		},
  		fontSize: {
  			'headline-lg': [
  				'56px',
  				{
  					lineHeight: '120%',
  					fontWeight: '700'
  				}
  			],
  			'headline-md': [
  				'48px',
  				{
  					lineHeight: '120%',
  					fontWeight: '700'
  				}
  			],
  			'headline-sm': [
  				'40px',
  				{
  					lineHeight: '120%',
  					fontWeight: '700'
  				}
  			],
  			'title-lg-semibold': [
  				'32px',
  				{
  					lineHeight: '120%',
  					fontWeight: '600'
  				}
  			],
  			'title-lg-bold': [
  				'32px',
  				{
  					lineHeight: '120%',
  					fontWeight: '700'
  				}
  			],
  			'title-md-semibold': [
  				'24px',
  				{
  					lineHeight: '120%',
  					fontWeight: '600'
  				}
  			],
  			'title-md-bold': [
  				'24px',
  				{
  					lineHeight: '120%',
  					fontWeight: '700'
  				}
  			],
  			'title-sm-semibold': [
  				'20px',
  				{
  					lineHeight: '120%',
  					fontWeight: '600'
  				}
  			],
  			'title-sm-regular': [
  				'20px',
  				{
  					lineHeight: '120%',
  					fontWeight: '400'
  				}
  			],
  			'body-lg-regular': [
  				'18px',
  				{
  					lineHeight: '150%',
  					fontWeight: '400'
  				}
  			],
  			'body-lg-semibold': [
  				'18px',
  				{
  					lineHeight: '150%',
  					fontWeight: '600'
  				}
  			],
  			'body-md-regular': [
  				'16px',
  				{
  					lineHeight: '150%',
  					fontWeight: '400'
  				}
  			],
  			'body-md-semibold': [
  				'16px',
  				{
  					lineHeight: '150%',
  					fontWeight: '600'
  				}
  			],
  			'body-sm-regular': [
  				'14px',
  				{
  					lineHeight: '150%',
  					fontWeight: '400'
  				}
  			],
  			'body-sm-semibold': [
  				'14px',
  				{
  					lineHeight: '150%',
  					fontWeight: '600'
  				}
  			],
  			'label-lg-regular': [
  				'16px',
  				{
  					lineHeight: '150%',
  					fontWeight: '400'
  				}
  			],
  			'label-lg-semibold': [
  				'16px',
  				{
  					lineHeight: '150%',
  					fontWeight: '600'
  				}
  			],
  			'label-md-regular': [
  				'14px',
  				{
  					lineHeight: '150%',
  					fontWeight: '400'
  				}
  			],
  			'label-md-semibold': [
  				'14px',
  				{
  					lineHeight: '150%',
  					fontWeight: '600'
  				}
  			],
  			'label-sm-regular': [
  				'12px',
  				{
  					lineHeight: '140%',
  					fontWeight: '400'
  				}
  			],
  			'label-sm-semibold': [
  				'12px',
  				{
  					lineHeight: '140%',
  					fontWeight: '600'
  				}
  			]
  		},
  		colors: {
  			brand: {
  				primary: '#005FF0',
  				secondry: '#FFA200'
  			},
  			primaryTint: {
  				'50': '#F2F7FF',
  				'100': '#E3EDFC',
  				'200': '#BDE4FC',
  				'300': '#96D0FA',
  				'400': '#499CF5'
  			},
  			primaryShade: {
  				'600': '#0053D9',
  				'700': '#003EB3',
  				'800': '#002D8F',
  				'900': '#001E6B',
  				'950': '#001145'
  			},
  			secondryTint: {
  				'50': '#FFFDF2',
  				'100': '#FFFAE6',
  				'200': '#FFF1BF',
  				'300': '#FFE699',
  				'400': '#FFC94D'
  			},
  			secondryShade: {
  				'600': '#E68E00',
  				'700': '#BF6C00',
  				'800': '#994F00',
  				'900': '#733600',
  				'950': '#4A1F00'
  			},
  			success: {
  				'100': '#E0FCEF',
  				'200': '#A1F6CE',
  				'300': '#63F0AE',
  				'400': '#24E98D',
  				'500': '#12B76A'
  			},
  			error: {
  				'100': '#FDEAE9',
  				'200': '#FAC1BD',
  				'300': '#F79790',
  				'400': '#F36E64',
  				'500': '#F04438'
  			},
  			warning: {
  				'100': '#FEF3E4',
  				'200': '#FCDAAD',
  				'300': '#FBC176',
  				'400': '#F9A940',
  				'500': '#F79009'
  			},
  			background: 'hsl(var(--background))',
  			text: {
  				'200': '#D3DBE0',
  				'400': '#98A2B3',
  				'500': '#667085',
  				'900': '#101828'
  			},
  			shade: {
  				black: '#0C0C0C',
  				white: '#FFFFFF'
  			},
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		spacing: {
  			'1': '8px',
  			'2': '16px',
  			'3': '24px',
  			'4': '32px',
  			'5': '40px',
  			'6': '48px',
  			'7': '56px',
  			'8': '64px',
  			'9': '72px',
  			'10': '80px'
  		},
  		borderRadius: {
  			sm: 'calc(var(--radius) - 4px)',
  			md: 'calc(var(--radius) - 2px)',
  			lg: 'var(--radius)'
  		},
  		width: {
  			'1440': '1440px'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
