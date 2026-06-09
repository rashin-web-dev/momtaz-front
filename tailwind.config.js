/** @type {import('tailwindcss').Config} */



module.exports = {
  // plugins: [require("daisyui")],

  
  content: [
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './pages-legacy/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './node_modules/tw-elements-react/dist/js/**/*.js',
  ],
  theme: {
    clipPath: {
      mypolygon: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 1rem))",
    },
    colors: {
      'grey': '#737578',
      'gold':'#BF953F'

    },

    // plugins: [
    //   // require("daisyui"),
    //   require('tailwind-clip-path'),
      
      
    // ],

    extend: {
      backgroundImage: theme => ({
        // 'food-pattern': "url('/public/media/images/bg1.jpg')",
        // 'red_paint': "url('/public/media/images/paint.png')",
        // 'red_paint_n': "url('/public/media/images/paint_n.png')",
        // 'black-wood': "url('/public/media/images/black-wood.jpg')",
        // 'brown-wood': "url('/public/media/images/brown-wood.jpg')",
        // 'order': "url('/public/media/images/order.png')",
      }),
      fontFamily: {
        // "Barlow-Regular": "Barlow Regular",
        // "Chalk": "Chalk",
        // "Right-Chalk": "Right Chalk",
        // "Marker": "Marker",
        "Kalam-Bold": "Kalam-Bold",
        "Kalam-Light": "Kalam-Light",
        "Kalam-Regular": "Kalam-Regular",
        "Iran-Sanse": "Iran Sanse",
        "Iran-Sanse-Web": "Iran Sanse Web",
        "Iran-Sanse-Light": "Iran Sanse Light",
        "Yekan-Bakh" : "Yekan Bakh",
        "Yekan-Bakh-regular" : "Yekan Bakh regular",
        "Yekan-Bakh-bold" : "Yekan Bakh bold",
        "vazir-Bold" : "vazir Bold",
        "vazir-Light" : "vazir Light",
        "BYekan" : "BYekan"



      },

      animation: {
        wiggle: 'wiggle 1s ease-in-out infinite',
      },
    },
  },
   plugins: [
    // require("tailwindcss-animate"),
      // require('tailwind-clip-path'),
    function ({ addVariant }) {
      // one universal child selector variant
      addVariant("child", "& > *");
      addVariant("child-hover", "& > *:hover");
      addVariant("child-first", "& > *:first-child");
      addVariant("child-last", "& > *:last-child");
      addVariant("child-odd", "& > *:nth-child(odd)");
      addVariant("child-even", "& > *:nth-child(even)");
    },
    function ({ addUtilities }) {
      addUtilities({

 
        ".ParagraphXSmall-DB-Roboto": {
          "font-size": "0.625rem",
          "line-height": "1.125rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphXSmall-R-Roboto": {
          "font-size": "0.625rem",
          "line-height": "1.125rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".DisplayXLarge-Roboto": {
          "font-size": "4.5rem",
          "line-height": "5rem",
          "font-family": "var(--font-roboto-Black), sans-serif",
          "font-weight": "700",
        },
        ".DisplayLarge-Roboto": {
          "font-size": "3rem",
          "line-height": "4rem",
          "font-family": "var(--font-roboto-Black), sans-serif",
          "font-weight": "700",
        },
        ".DisplayStandard-Roboto": {
          "font-size": "2.5rem",
          "line-height": "3rem",
          "font-family": "var(--font-roboto-Black), sans-serif",
          "font-weight": "700",
        },
        ".DisplaySmall-Roboto": {
          "font-size": "2rem",
          "line-height": "2.5rem",
          "font-family": "var(--font-roboto-Black), sans-serif",
          "font-weight": "900",
        },
        ".DisplayXSmall-Roboto": {
          "font-size": "1.5rem",
          "line-height": "2rem",
          "font-family": "var(--font-roboto-Black), sans-serif",
          "font-weight": "900",
        },
        ".TitleLarge-Roboto": {
          "font-size": "1.75rem",
          "line-height": "2.25rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "700",
        },
        ".TitleLarge-2-Roboto": {
          "font-size": "1.75rem",
          "line-height": "2.25rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".TitleBold-Roboto": {
          "font-size": "3rem",
          "line-height": "3.5rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".TitleStandard-Roboto": {
          "font-size": "1.375rem",
          "line-height": "1.75rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".TitleStandard-2-Roboto": {
          "font-size": "1.375rem",
          "line-height": "1.75rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".TitleStandard_R-Roboto": {
          "font-size": "1.375rem",
          "line-height": "1.75rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".TitleSmall-Roboto": {
          "font-size": "1rem",
          "line-height": "1.625rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".TitleXsmall-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".TitleXsmallLight-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-Light), sans-serif",
          "font-weight": "400",
        },
        ".LabeBold-XLarge-S-Roboto": {
          "font-size": "1rem",
          "line-height": "1.625rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".LabelXLarge-S-Roboto": {
          "font-size": "1.25rem",
          "line-height": "1.625rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".LabelXLarge-R-Roboto": {
          "font-size": "1.25rem",
          "line-height": "1.875rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".LabelLarge-DB-Roboto": {
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".LabelLarge-R-Roboto": {
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".LabelStandard-DB-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.25rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".LabelStandard-S-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.25rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "400",
        },
        ".LabelStandard-R-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.25rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".LabelSmall-S-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".LabelSmall-R-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".LabelXSmall-DB-Roboto": {
          "font-size": "0.625rem",
          "line-height": "0.875rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".LabelXSmall-R-Roboto": {
          "font-size": "0.625rem",
          "line-height": "0.875rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".Label2XSmall-S-Roboto": {
          "font-size": "0.5rem",
          "line-height": "0.875rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphXLarge-DB-Roboto": {
          "font-size": "1.25rem",
          "line-height": "1.875rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphXLarge-R-Roboto": {
          "font-size": "1.25rem",
          "line-height": "1.875rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".ParagraphLarge-DB-Roboto": {
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphLarge-R-Roboto": {
          "font-size": "1rem",
          "line-height": "1.5rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".ParagraphStandard-B-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.375rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "800",
        },
        ".ParagraphXStandard-B-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.375rem",
          "font-family": "var(--font-roboto-Bold), sans-serif",
          "font-weight": "700",
        },
        ".ParagraphStandard-R-Roboto": {
          "font-size": "0.875rem",
          "line-height": "1.375rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".ParagraphSmall-DB-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1.25rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphSmall-R-Roboto": {
          "font-size": "0.75rem",
          "line-height": "1.25rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
        ".ParagraphXSmall-DB-Roboto": {
          "font-size": "0.625rem",
          "line-height": "1.125rem",
          "font-family": "var(--font-roboto-SemiBold), sans-serif",
          "font-weight": "600",
        },
        ".ParagraphXSmall-R-Roboto": {
          "font-size": "0.625rem",
          "line-height": "1.125rem",
          "font-family": "var(--font-roboto-Regular), sans-serif",
          "font-weight": "400",
        },
      });
    },
  ],
}