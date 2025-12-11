import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  deleteProduct,
  deleteManyProducts,
} from "../api/productsApi";
// Icons
import {
  MdDeleteForever,
  MdOutlineEditNote,
  MdOutlineManageHistory,
} from "react-icons/md";

// Css
import styles from "./Products.module.css";
// Components
import Loader from "../components/Loader";
import Header from "../components/Header";
import ModalDelete from "../components/modal/ModalDelete";
import ModalEdit from "../components/modal/ModalEdit";
import Pagination from "../components/Pagination";
import ModalCreate from "../components/modal/ModalCreate";
import ModalBulkDelete from "../components/modal/ModalBulkDelete";

const Products = () => {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Bulk Delete
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["products", searchQuery, page],
    queryFn: () =>
      getProducts({ name: searchQuery, page }).then((res) => res.data),
    keepPreviousData: true,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
      setShowDeleteModal(false);
    },
  });

  const deleteManyMutation = useMutation({
    mutationFn: deleteManyProducts,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
      setSelectedIds([]);
      setShowBulkDeleteModal(false);
    },
  });

  useEffect(() => {
    setSelectedIds([]);
  }, [page, searchQuery]);

  if (isLoading) return <Loader />;

  return (
    <>
      <Header onSearch={setSearchQuery} />
      {isFetching && <p className={styles.loadingText}>در حال جستجو ...</p>}
      <div className={styles.container}>
        <div className={styles.title}>
          <div>
            <MdOutlineManageHistory />
            <h2>مدیریت کالا</h2>
          </div>
          {selectedIds.length > 0 && (
            <button
              className={styles.bulkDeleteBtn}
              onClick={() => setShowBulkDeleteModal(true)}
            >
              حذف گروهی ({selectedIds.length})
            </button>
          )}
          <button onClick={() => setShowCreateModal(true)}>افزودن محصول</button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.bulkDel}>
                <input
                  type="checkbox"
                  checked={
                    data?.data &&
                    data.data.length > 0 &&
                    selectedIds.length === data.data.length
                  }
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedIds(data.data.map((p) => p.id));
                    } else {
                      setSelectedIds([]);
                    }
                  }}
                  id="bulkDel"
                />
                <label htmlFor="bulkDel">انتخاب همه</label>
              </th>
              <th>نام کالا</th>
              <th>قیمت</th>
              <th>موجودی</th>
              <th>شناسه کالا</th>
              <th>ویرایش / حذف</th>
            </tr>
          </thead>

          <tbody>
            {data.data.map((p) => (
              <tr key={p.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(p.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds((prev) => [...prev, p.id]);
                      } else {
                        setSelectedIds((prev) =>
                          prev.filter((id) => id !== p.id)
                        );
                      }
                    }}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.price} $</td>
                <td>{p.quantity}</td>
                <td>{p.id}</td>

                <td className={styles.action}>
                  {/* <button onClick={() => navigate(`/product/${p.id}`)}> */}
                  <button
                    onClick={() => {
                      setSelectedProduct(p);
                      setShowEditModal(true);
                    }}
                  >
                    <MdOutlineEditNote />
                  </button>
                  {/* <button onClick={() => deleteMutation.mutate(p.id)}> */}
                  <button
                    onClick={() => {
                      setSelectedProduct(p);
                      setShowDeleteModal(true);
                    }}
                  >
                    <MdDeleteForever />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          page={data.page}
          totalPages={data.totalPages}
          changeHandler={(p) => setPage(p)}
        />
      </div>

      {showEditModal && selectedProduct && (
        <ModalEdit
          product={selectedProduct}
          onClose={() => setShowEditModal(false)}
          onSuccess={() => queryClient.invalidateQueries(["products"])}
        />
      )}

      {/* Modal Delete */}
      {showDeleteModal && selectedProduct && (
        <ModalDelete
          product={selectedProduct}
          onClose={() => setShowDeleteModal(false)}
          onDelete={() => deleteMutation.mutate(selectedProduct.id)}
        />
      )}

      {/* Modal Create */}
      {showCreateModal && (
        <ModalCreate onClose={() => setShowCreateModal(false)} />
      )}

      {/* Modal Bulk Delete */}
      {showBulkDeleteModal && (
        <ModalBulkDelete
          count={selectedIds.length}
          onClose={() => setShowBulkDeleteModal(false)}
          onDelete={() => deleteManyMutation.mutate(selectedIds)}
        />
      )}
    </>
  );
};

export default Products;
