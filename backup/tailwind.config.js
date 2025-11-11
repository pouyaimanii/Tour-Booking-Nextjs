/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        yekan: ["YekanBakh", "sans-serif"],
      },
      fontSize: {
        "headline-lg": ["56px", { lineHeight: "120%", fontWeight: "700" }],
        "headline-md": ["48px", { lineHeight: "120%", fontWeight: "700" }],
        "headline-sm": ["40px", { lineHeight: "120%", fontWeight: "700" }],






        // 🟣 Title section
        "title-lg-semibold": ["32px", { lineHeight: "120%", fontWeight: "600" }],
        "title-lg-bold": ["32px", { lineHeight: "120%", fontWeight: "700" }],

         // Title Medium
        "title-md-semibold": ["24px", { lineHeight: "120%", fontWeight: "600" }],
        "title-md-bold": ["24px", { lineHeight: "120%", fontWeight: "700" }],

        // Title Small
        "title-sm-semibold": ["20px", { lineHeight: "120%", fontWeight: "600" }],
        "title-sm-regular": ["20px", { lineHeight: "120%", fontWeight: "400" }],





         // Body Large
        "body-lg-regular": ["18px", { lineHeight: "150%", fontWeight: "400" }],
        "body-lg-semibold": ["18px", { lineHeight: "150%", fontWeight: "600" }],

        // Body Medium
        "body-md-regular": ["16px", { lineHeight: "150%", fontWeight: "400" }],
        "body-md-semibold": ["16px", { lineHeight: "150%", fontWeight: "600" }],

         // Body Small
        "body-sm-regular": ["14px", { lineHeight: "150%", fontWeight: "400" }],
        "body-sm-semibold": ["14px", { lineHeight: "150%", fontWeight: "600" }],





        // Label Large
        "label-lg-regular": ["16px", { lineHeight: "150%", fontWeight: "400" }],
        "label-lg-semibold": ["16px", { lineHeight: "150%", fontWeight: "600" }],


        // Label Medium
        "label-md-regular": ["14px", { lineHeight: "150%", fontWeight: "400" }],
        "label-md-semibold": ["14px", { lineHeight: "150%", fontWeight: "600" }],



         // Label Small
        "label-sm-regular": ["12px", { lineHeight: "140%", fontWeight: "400" }],
        "label-sm-semibold": ["12px", { lineHeight: "140%", fontWeight: "600" }], 









      },
      
      colors: {
        brand : {
          primary: "#005FF0",
          secondry: "#FFA200"
        },

        primaryTint: {
          50: "#F2F7FF",
          100: "#E3EDFC",
          200: "#BDE4FC",
          300: "#96D0FA",
          400: "#499CF5",

        },


        primaryShade: {
          600: "#0053D9",
          700: "#003EB3",
          800: "#002D8F",
          900: "#001E6B",
          950: "#001145",
          

        },



        secondryTint:{
          50: "#FFFDF2",
          100: "#FFFAE6",
          200: "#FFF1BF",
          300: "#FFE699",
          400: "#FFC94D",

        },


        secondryShade: {
          600: "#E68E00",
          700: "#BF6C00",
          800: "#994F00",
          900: "#733600",
          950: "#4A1F00",
          
        },



        success: {
          100: "#E0FCEF",
          200: "#A1F6CE",
          300: "#63F0AE",
          400: "#24E98D",
          500: "#12B76A",

        },



        error: {
          100: "#FDEAE9",
          200: "#FAC1BD",
          300: "#F79790",
          400: "#F36E64",
          500: "#F04438",
        },




        warning : {
          100: "#FEF3E4",
          200: "#FCDAAD",
          300: "#FBC176",
          400: "#F9A940",
          500: "#F79009",
        },

        background : {
          50: "#F9FBFC",
          100: "#F5F8FC",
          200: "#F3F3F3",
          300: "#E9EFF4",
          400: "#E0E6F2",
          500: "#DAE4ED",
          600: "#D3DEE9",
          700: "#CCD9E5",
          800: "#C4D3E2",
          900: "#BDCEDE",
          
        },


        text: {
          200: "#D3DBE0",
          400: "#98A2B3",
          500: "#667085",
          900: "#101828",
        },

        shade: {
          black: "#0C0C0C",
          white: "#FFFFFF",
        },




      },
      spacing: {
        1: '8px',
        2: '16px',
        3: '24px',
        4: '32px',
        5: '40px',
        6: '48px',
        7: '56px',
        8: '64px',
        9: '72px',
        10: '80px',
      },

      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },


      width: {
        1440: '1440px',
      },
    },
  },
  plugins: [],
};
