import { useEffect, useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import type { OrderItem } from '../interfaces/order.interface';
import { useApiError } from '../hooks/useApiError';

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (orderData: {
    description: string;
    totalAmount: number;
    status: string;
    items: OrderItem[];
    deliveryDate: string | null;
  }) => Promise<void>;
}

export function CreateOrderModal({
  isOpen,
  onClose,
  onSubmit,
}: CreateOrderModalProps) {
  const [description, setDescription] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [status, setStatus] = useState('Draft');
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null);
  const [items, setItems] = useState<OrderItem[]>([
    { name: '', quantity: '' as any },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    description?: string;
    totalAmount?: string;
    deliveryDate?: string;
    items?: string;
    server?: string
  }>({});
  const { error, handleError, clearError } = useApiError();

  useEffect(() => {
    setErrors({});
  }, []);

  /**
   * Validates the form fields before submission
   * 
   * @returns {boolean} Returns true if the form is valid, false otherwise
   */
  const validateForm = () => {
    const newErrors: {
      description?: string;
      totalAmount?: string;
      deliveryDate?: string;
      items?: string;
    } = {};

    // Validate that total amount is provided and greater than 0
    if (!totalAmount || parseFloat(totalAmount) <= 0) {
      newErrors.totalAmount = 'Total amount must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  /**
   * Handles form submission
   * 
   * Validates the form, filters out invalid items, and submits the order data.
   * On success, resets the form to its initial state. On error, displays error messages.
   * 
   * @param {React.SyntheticEvent<HTMLFormElement>} e - The form submission event
   */
  const handleSubmit = async (e:React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      return;
    }
    clearError();

    setIsSubmitting(true);
    try {
      // Filter out items with empty names or invalid quantities
      const validItems = items.filter(
        (item) => item.name.trim() && item.quantity > 0
      );
      // Convert empty string to null for delivery date
      const deliveryDateChecked = deliveryDate === '' ? null : deliveryDate
      
      // Submit the order data to the parent component
      await onSubmit({
        description,
        totalAmount: parseFloat(totalAmount),
        status,
        items: validItems,
        deliveryDate: deliveryDateChecked,
      });

      // Reset form to initial state after successful submission
      setDescription('');
      setTotalAmount('');
      setStatus('Draft');
      setDeliveryDate('');
      setItems([{ name: '', quantity: 0 }]);
      setErrors({});
    } catch (err) {
      // Handle and display any errors that occur during submission
      handleError(err);
      console.log(error)
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Adds a new empty item to the items array
   * 
   * Creates a new item with empty name and quantity 0, and appends it to the existing items list.
   */
  const handleAddItem = () => {
    setItems([...items, { name: '', quantity: 0 }]);
  };

  /**
   * Removes an item from the items array at the specified index
   * 
   * Ensures at least one item remains in the array. If removing the last item,
   * it replaces it with a new empty item instead of leaving the array empty.
   * 
   * @param {number} index - The index of the item to remove
   */
  const handleRemoveItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    // Ensure at least one item always exists in the array
    setItems(newItems.length > 0 ? newItems : [{ name: '', quantity: 1 }]);
  };

  /**
   * Updates a specific field of an item in the items array
   * 
   * Creates a new array with the updated item, maintaining immutability.
   * 
   * @param {number} index - The index of the item to update
   * @param {keyof OrderItem} field - The field name to update ('name' or 'quantity')
   * @param {string | number} value - The new value for the field
   */
  const handleItemChange = (
    index: number,
    field: keyof OrderItem,
    value: string | number
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed z-10 inset-0 overflow-y-auto">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        <span
          className="hidden sm:inline-block sm:align-middle sm:h-screen"
          aria-hidden="true"
        >
          &#8203;
        </span>

        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6 w-full max-h-[90vh] overflow-y-auto">
          <div className="absolute top-0 right-0 pt-4 pr-4 z-10">
            <button
              aria-label="Close"
              type="button"
              onClick={onClose}
              className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="sm:flex sm:items-start">
            <div className="w-full mt-3 text-center sm:mt-0 sm:text-left">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Create New Order
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Description
                  </label>
                  <input
                    type="text"
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`mt-1 block w-full border ${errors.description ? 'border-red-300' : 'border-gray-300'
                      } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                    placeholder="Enter order description"
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="totalAmount"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Total Amount ($)
                    </label>
                    <input
                      type="number"
                      id="totalAmount"
                      value={totalAmount}
                      onChange={(e) => setTotalAmount(e.target.value)}
                      step="0.01"
                      min="0"
                      className={`mt-1 block w-full border ${errors.totalAmount
                        ? 'border-red-300'
                        : 'border-gray-300'
                        } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                      placeholder="0.00"
                    />
                    {errors.totalAmount && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.totalAmount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="status"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Status
                    </label>
                    <select
                      id="status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    >
                      <option>Draft</option>
                      <option>Pending</option>
                      <option>Sent</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="deliveryDate"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Delivery Date
                  </label>
                  <input
                    type="date"
                    id="deliveryDate"
                    value={deliveryDate ?? ""}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className={`mt-1 block w-full border ${errors.deliveryDate
                      ? 'border-red-300'
                      : 'border-gray-300'
                      } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                  />
                  {errors.deliveryDate && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.deliveryDate}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Items
                    </label>
                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add Item
                    </button>
                  </div>

                  <div className="space-y-2 ">
                    {items.map((item, index) => (
                      <div key={index} className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            handleItemChange(index, 'name', e.target.value)
                          }
                          className="flex-1 min-w-0 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Item name"
                        />
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'quantity',
                              e.target.value === '' ? '' : parseInt(e.target.value) || 0
                            )
                          }
                          min="1"
                          className="w-24 flex-shrink-0 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="Quantity"
                        />
                        {items.length > 1 && (
                          <button
                            aria-label="Close"
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="px-3 py-2 border border-red-300 rounded-md text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {errors.items && (
                    <p className="mt-1 text-sm text-red-600">{errors.items}</p>
                  )}
                </div>

                {error && (
                  <div className="rounded-md bg-red-50 p-4">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:col-start-2 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent mr-2"></div>
                        Creating...
                      </span>
                    ) : (
                      'Create Order'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}