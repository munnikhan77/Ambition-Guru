import {useNuxtApp} from "#app";
import {defineStore} from "pinia";
import {ref} from "vue";
import type {RegistrationForm} from "~/interfaces/registrationInterface";

interface TenantSetupEvent {
    message: string;
    progress: number;
    step: string;
    extra?: Record<string, unknown>;
}

export const useRegistrationStore = defineStore("registration", () => {
    const registrationForm = ref<RegistrationForm>({
        email: "",
        organization_name: "",
        full_name: "",
        mobile_number: "",
        domain_name: "",
        extra: {},
    });

    const loading = ref<boolean>(false);

    const STORAGE_KEY = "registration-form";

    const tenantCreationStarted = ref(false);
    const databaseMigrating = ref(false);
    const databaseSeeding = ref(false);
    const userCreating = ref(false);
    const tenantCreationCompleted = ref(false);
    const setupMessage = ref("");
    const setupProgress = ref(0);
    const tenantId = ref("");
    const userInvitationLink = ref("");
    const currentStep = ref<number>(0);

    const saveToLocal = () => {
        if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(registrationForm.value));
        }
    };

    const restoreFromLocal = () => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                Object.assign(
                    registrationForm.value,
                    JSON.parse(saved) as RegistrationForm,
                );
            }
        }
    };

    const clearLocal = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem(STORAGE_KEY);
        }
        registrationForm.value = {
            email: "",
            organization_name: "",
            full_name: "",
            mobile_number: "",
            domain_name: "",
            extra: {},
        };
        setupMessage.value = "";
        setupProgress.value = 0;
    };

    const generateOtp = async (formData: { email?: string }) => {
        const {$api} = useNuxtApp();
        loading.value = true;
        try {
            const response = await $api.post("/central/auth/generate-otp", {
                email: formData.email,
            });
            return response.data;
        } finally {
            loading.value = false;
        }
    };

    const verifyOtp = async (payload: { email: string; otp: string }) => {
        const {$api} = useNuxtApp();
        loading.value = true;
        try {
            const response = await $api.post("/central/auth/verify-otp", payload);
            return response.data;
        } finally {
            loading.value = false;
        }
    };

    const checkDomainExist = async () => {
        const {$api} = useNuxtApp();
        loading.value = true;
        try {
            const response = await $api.get("/central/website/check-domain-exist");
            return response.data;
        } finally {
            loading.value = false;
        }
    };

    const submitRegistration = async (payload: RegistrationForm) => {
        tenantCreationStarted.value = true;
        const {$api} = useNuxtApp();
        loading.value = true;
        try {
            const response = await $api.post("/central/website/register", payload);
            return response.data;
        } finally {
            loading.value = false;
        }
    };

    const createTenant = async (registrationId: number) => {
        const {$api} = useNuxtApp();
        loading.value = true;

        try {
            const response = await $api.post(
                `/central/website/create-tenant/${registrationId}`,
            );
            tenantId.value = response?.data?.data?.tenant_id;
            localStorage.setItem("tenantId", tenantId.value);
            await setCurrentStep(tenantId.value, 1);
            listenForTenantSetupJob(tenantId.value);
            return response.data;
        } finally {
            loading.value = false;
        }
    };

    const setCurrentStep = async (tenantId: string, step: number) => {
        const {$api} = useNuxtApp();
        try {
            const response = await $api.post(
                `/central/website/set-tenant-creation-step/${tenantId}`,
                {
                    step: step,
                },
            );
            return response.data;
        } catch (error) {
            console.error("Failed to update step", error);
        }
    };

    const getCurrentStep = async (tenantId: string) => {
        const {$api} = useNuxtApp();
        try {
            const response = await $api.get(
                `/central/website/get-tenant-creation-step/${tenantId}`,
            );
            currentStep.value = response.data.data.current_step;
            return response.data;
        } catch (error) {
            console.error("Failed to update step", error);
        }
    };

    // const getUserInvitationLink = async (tenantId: string) => {
    //   const { $api } = useNuxtApp();
    //   loading.value = true;

    //   try {
    //     const response = await $api.post(
    //       `/central/website/get-user-invitation-link/${tenantId}`,
    //     );
    //     userInvitationLink.value = response?.data?.invitation_link;
    //     tenantCreationCompleted.value = true;
    //     return response.data;
    //   } finally {
    //     loading.value = false;
    //   }
    // };

    const listenForTenantSetupJob = (tenantId: string) => {
        if (!tenantId) return;

        const {$socket} = useNuxtApp();
        const channelName = `tenant_setup_${tenantId}`;

        if (!$socket.connected) {
            $socket.connect();
        }

        $socket.leave(channelName);

        $socket
            .channel(channelName)
            .listen(
                "\\Modules\\Central\\Events\\SendSocketForTenantSetupProgress",
                (event: TenantSetupEvent) => {
                    console.log("Tenant setup event:", event);

                    setupMessage.value = event.message;
                    setupProgress.value = event.progress;

                    switch (event.step) {
                        case "migration-started":
                            databaseMigrating.value = true;
                            break;

                        case "seeding-started":
                            databaseSeeding.value = true;
                            break;

                        case "user-creation-started":
                            userCreating.value = true;
                            break;

                        case "user-invitation-generated":
                            if (
                                event.extra?.invitation_url &&
                                typeof event.extra.invitation_url === "string"
                            ) {
                                userInvitationLink.value = event.extra.invitation_url;
                                tenantCreationCompleted.value = true;
                            }
                            break;
                    }
                },
            );
    };

    return {
        registrationForm,
        loading,
        saveToLocal,
        restoreFromLocal,
        clearLocal,
        generateOtp,
        verifyOtp,
        checkDomainExist,
        submitRegistration,
        createTenant,
        setupMessage,
        setupProgress,
        tenantCreationStarted,
        databaseMigrating,
        databaseSeeding,
        userCreating,
        tenantCreationCompleted,
        userInvitationLink,
        tenantId,
        listenForTenantSetupJob,
        setCurrentStep,
        getCurrentStep,
        currentStep,
    };
});
