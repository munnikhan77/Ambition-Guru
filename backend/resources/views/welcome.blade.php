<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ambition Guru College</title>

    <script src="https://cdn.tailwindcss.com"></script>

    <style>
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&display=swap');
        body { font-family: 'Instrument Sans', sans-serif; }
    </style>
</head>
<body class="antialiased bg-[#FDFDFC] text-[#1B1B18]">

    <div class="flex flex-col items-center justify-center min-h-screen p-6">

        <div class="relative mb-8">
            <div class="absolute inset-0 rounded-full border-2 border-gray-100 -m-2"></div>

            <div class="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md overflow-hidden border border-gray-200">
                <img
                    src="{{ asset('ag-college.png') }}"
                    alt="AG College Logo"
                    class="w-full h-full object-cover"
                >   
            </div>
        </div>

        <div class="text-center max-w-2xl">
            <h1 class="text-4xl font-semibold tracking-tight sm:text-6xl mb-6">
              Ambition Guru College
            </h1>
            <p class="text-lg text-gray-500 leading-relaxed px-4">
                Welcome to <span class="text-[#1B1B18] font-medium">Ambition Guru College</span>, dedicated to providing quality education and development opportunities.
            </p>
        </div>

        <div class="mt-10">
            <button class="px-6 py-3 bg-[#1B1B18] text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                Learn Our Story
            </button>
        </div>
    </div>

</body>
</html>
