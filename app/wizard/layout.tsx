import { FormProvider } from '../context/FormContext';

export default function WizardLayout({ children }: { children: React.ReactNode }) {
  return <FormProvider>{children}</FormProvider>;
}
