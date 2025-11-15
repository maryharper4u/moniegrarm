"use client"

import { useState } from 'react';
import { ChevronRight, LocateFixed } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { mockTrackingData, Transaction } from '@/components/data/mockTrackingData'; // Import the mock data and Transaction type
import { TransactionTracker } from '@/components/TransactionTracker';

// Form schema
const formSchema = z.object({
  reference: z.string().min(1, { message: 'Authorization or Reference # is required' }),
  yourLastName: z.string().min(1, { message: 'Your last name is required' }),
});

export default function Home() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { reference: '', yourLastName: '' },
  });

  const [trackingInfo, setTrackingInfo] = useState<Transaction | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);

    setTimeout(() => {
      const foundTransaction = mockTrackingData.find(
        txn =>
          txn.reference === data.reference &&
          txn.lastName.toLowerCase() === data.yourLastName.toLowerCase()
      );

      if (foundTransaction) {
        setTrackingInfo(foundTransaction);
        setModalVisible(true);
        setErrorMessage(null);
        toast('Transaction found! Status is displayed below.', {
          position: 'bottom-right',
        });
      } else {
        setTrackingInfo(null);
        setErrorMessage('No transaction found with the provided details.');
        setModalVisible(false);
        toast.error('No transaction found with the provided details.', {
          position: 'bottom-right',
        });
      }

      setLoading(false);
    }, 1500);
  };

  const closeModal = () => setModalVisible(false);

  return (
    <div>
      {/* Header and form */}
      <div className="flex items-center gap-3 py-4 max-w-[1000px] mx-auto px-5">
        <LocateFixed />
        <h1 className="font-semibold text-xl">Track a Transaction</h1>
      </div>

      <div className="border bg-white">
        <div className="py-8 flex flex-col md:flex-row gap-7 max-w-[1000px] mx-auto px-5">
          {/* Left description */}
          <div className="w-full md:w-[45.6667%]">
            <p className="font-medium mb-1">Look up a transfer or payment:</p>
            <p className="text-[#7e7874]">Find the status of any transaction by entering its authorization or reference number, and your last name.</p>
          </div>

          {/* Right form */}
          <div className="w-full md:w-[54.3333%]">
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FieldSet>
                <FieldGroup className="gap-4">
                  <Controller
                    name="reference"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input {...field} placeholder="Authorization or Reference #" className="p-7 px-4 rounded" />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />

                  <Controller
                    name="yourLastName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input {...field} placeholder="Your last name" className="p-7 px-4 rounded" />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </FieldSet>

              <Field orientation="horizontal" className="mt-5 justify-end">
                <Button
                  type="submit"
                  className="w-full md:w-[300px] rounded-full bg-[#009CDE] hover:bg-[#009CDE]/90 text-white"
                >
                  <span>Track</span>
                  <ChevronRight />
                </Button>
              </Field>
            </form>

            {errorMessage && <p className="text-red-500 text-sm mt-2">{errorMessage}</p>}
          </div>
        </div>
      </div>

      {/* Transaction Modal */}
      {modalVisible && trackingInfo && !loading && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
          <div className="bg-white sm:p-6 w-full h-screen rounded-lg overflow-auto relative">
            <TransactionTracker trackingInfo={trackingInfo} closeModal={closeModal} />
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
          <div className="bg-white p-6 w-[300px] rounded-lg">
            <h2 className="text-center font-medium">Loading...</h2>
            <div className="mt-4 flex justify-center">
              <div className="w-6 h-6 border-4 border-t-blue-500 border-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
