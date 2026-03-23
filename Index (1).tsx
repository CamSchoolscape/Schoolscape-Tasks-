import AppSidebar from "@/components/AppSidebar";
import ProjectBoard from "@/components/ProjectBoard";
import EventOverview from "@/components/EventOverview";
import { useAppState } from "@/hooks/useAppState";

const Index = () => {
  const {
    events,
    selectedEvent,
    selectedEventId,
    setSelectedEventId,
    selectedProjectId,
    setSelectedProjectId,
    addTask,
    updateTaskStatus,
    deleteTask,
    addProject,
    addDepartment,
  } = useAppState();

  // Find selected project across all departments
  let selectedProject = null;
  let selectedDepartment = null;
  if (selectedProjectId && selectedEvent) {
    for (const dept of selectedEvent.departments) {
      const proj = dept.projects.find((p) => p.id === selectedProjectId);
      if (proj) {
        selectedProject = proj;
        selectedDepartment = dept;
        break;
      }
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar
        events={events}
        selectedEventId={selectedEventId}
        onSelectEvent={setSelectedEventId}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onAddDepartment={addDepartment}
        onAddProject={addProject}
      />

      {selectedProject && selectedDepartment ? (
        <ProjectBoard
          projectName={selectedProject.name}
          departmentName={selectedDepartment.name}
          departmentColor={selectedDepartment.color}
          tasks={selectedProject.tasks}
          onAddTask={(title, assigneeId) => addTask(selectedProject!.id, title, assigneeId)}
          onUpdateStatus={updateTaskStatus}
          onDeleteTask={deleteTask}
        />
      ) : selectedEvent ? (
        <EventOverview event={selectedEvent} onSelectProject={setSelectedProjectId} />
      ) : null}
    </div>
  );
};

export default Index;
