<template>
    <div class="bg-[#FFFAF4] h-screen flex justify-center items-center">
        <div class="">
            <div class="text-center font-extrabold text-[#995401] text-4xl md:text-5xl 2xl:text-7xl font-new-kansas">
                {{ $t('cabinet') }}
            </div>
            <div class="text-center mt-4 text-xl md:text-2xl font-bold text-[#13131F] md:w-2/3 mx-auto font-new-kansas">
                {{ $t('cabinetDescpu') }}
            </div>
            <div class="flex justify-center mt-8">
                <router-link 
                to="/makeAppointment"
                class="bg-[#1B712A] inline-block px-12 2xl:px-16 py-2 rounded-full text-white cursor-pointer font-semibold text-lg xl:text-xl 2xl:text-2xl text-center">
                    {{ $t("takeRdv") }}
                </router-link>
            </div>
        </div>
    </div>
</template>