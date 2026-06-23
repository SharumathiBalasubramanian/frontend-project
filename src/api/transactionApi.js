import axios from "axios";

const API =
  "https://api-mockforge.onrender.com/api/databases/6a36238f9fce5eda408826a8/resources/transaction";

export const getTransactions =
  async () => {
    const res =
      await axios.get(API);

    return res.data;
  };

export const createTransaction =
  async (data) => {
    const res =
      await axios.post(
        API,
        data
      );

    return res.data;
  };

export const updateTransaction =
  async (
    id,
    data
  ) => {
    const res =
      await axios.put(
        `${API}/${id}`,
        data
      );

    return res.data;
  };

export const deleteTransaction =
  async (id) => {
    return axios.delete(
      `${API}/${id}`
    );
  };