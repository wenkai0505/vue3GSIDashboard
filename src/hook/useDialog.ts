// useDialog.ts
import { ref } from 'vue';

export default function useDialog() {

    const isOpen = ref(false);

  const openDialog = (tableData?: any) => {
        isOpen.value = true 
            console.log("Opening dialog", tableData);
    }

    return {
        isOpen,
        openDialog
    };
}
