import React from "react";
import { LuPlus } from "react-icons/lu";
import { CARD_BG } from "../../utils/data";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/Layouts/DashboardLayout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import SummaryCard from "../../components/Cards/SummaryCard";
import Modal from "../../components/Modal";
import CreateSessionForm from "./CreateSessionForm";
import { LuTrash } from "react-icons/lu";
import DeleteAlertContent from "../../components/DeleteAlertContent";
import { getInitials } from "../../utils/helper";

const Dashboard = () => {
  const navigate = useNavigate();

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [sessions, setSessions] = useState();

  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    open: false,
    data: null,
  });

  const fetchAllSessions = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.SESSION.GET_ALL);
      setSessions(response.data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const deleteSession = async (sessionData) => {
    try {
      await axiosInstance.delete(API_PATHS.SESSION.DELETE(sessionData?._id));
      toast.success("Session Deleted Successfully");
      setOpenDeleteAlert({
        open: false,
        data: null,
      });
      fetchAllSessions();
    } catch (error) {
      console.error("Error deleting session data:", error);
    }
  };

  useEffect(() => {
    fetchAllSessions();
  }, []);

  return (
    <DashboardLayout>
      {/* Header row */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold text-[#18181B]">
          Your Sessions
        </h2>

        <button
          className="flex items-center gap-2 px-5 py-3 rounded-xl 
                   bg-[#0EA5A4] text-white font-medium
                   hover:bg-[#0D9488] transition shadow-sm"
          onClick={() => setOpenCreateModal(true)}
        >
          <LuPlus className="text-lg" />
          Create New Session
        </button>
      </div>

      {/* Sessions grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sessions?.map((data, index) => (
          <SummaryCard
            key={data.id}
            colors={CARD_BG[index % CARD_BG.length]}
            role={data.role || ""}
            topicsToFocus={data?.topicsToFocus || ""}
            experience={data?.experience || ""}
            questions={data.questions?.length || "-"}
            description={data.description || ""}
            lastUpdated={
              data?.updatedAt
                ? moment(data.updatedAt).format("DD MMM, YYYY")
                : ""
            }
            onSelect={() => navigate(`/interview-prep/${data.id}`)}
            onDelete={() =>
              setOpenDeleteAlert({ open: true, data: data })
            }
          />
        ))}
      </div>

      {/* Create session modal */}
      <Modal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        hideHeader
      >
        <div className="p-2">
          <CreateSessionForm />
        </div>
      </Modal>

      {/* Delete session modal */}
      <Modal
        isOpen={openDeleteAlert.open}
        onClose={() =>
          setOpenDeleteAlert({ open: false, data: null })
        }
        title="Delete Session"
      >
        <div className="mt-2">
          <DeleteAlertContent
            content="Are you sure you want to delete this session? This action cannot be undone."
            onDelete={() => deleteSession(openDeleteAlert.data)}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Dashboard;
