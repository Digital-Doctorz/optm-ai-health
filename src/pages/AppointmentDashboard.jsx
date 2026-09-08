import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  CalendarCheck,
  Shield,
  LogIn
} from "lucide-react";
import { base44 } from '@/api/base44Client';
import { Appointment } from "../entities/Appointment";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { format } from "date-fns";

// Authorization Component
const AuthorizationScreen = () => (
  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 p-6">
    <Card className="w-full max-w-md text-center shadow-2xl">
      <CardHeader>
        <div className="mx-auto bg-red-100 p-4 rounded-full">
          <Shield className="w-12 h-12 text-red-600" />
        </div>
        <CardTitle className="mt-4 text-2xl font-bold">Access Denied</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-6">
          You must be logged in as an administrator to access the Appointment Dashboard.
        </p>
        <Button onClick={() => base44.auth.redirectToLogin(window.location.href)} className="w-full">
          <LogIn className="w-4 h-4 mr-2" />
          Admin Login
        </Button>
      </CardContent>
    </Card>
  </div>
);

// Loading Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <RefreshCw className="w-8 h-8 text-green-600 animate-spin" />
  </div>
);

export default function AppointmentDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true); // Manages loading state for data fetching
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0
  });

  const [addForm, setAddForm] = useState({
    name: "",
    age: "",
    sex: "Male",
    contactNumber: "",
    location: "Delhi",
    appointmentDate: format(new Date(), 'yyyy-MM-dd'),
    preferredTime: "",
    problemDescription: ""
  });

  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    sex: "",
    contactNumber: "",
    location: "",
    appointmentDate: "",
    preferredTime: "",
    problemDescription: ""
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const appointmentData = await Appointment.list('-created_date');
      setAppointments(appointmentData);

      const statsData = {
        total: appointmentData.length,
        pending: appointmentData.filter(apt => apt.status === 'Pending').length,
        confirmed: appointmentData.filter(apt => apt.status === 'Confirmed').length,
        completed: appointmentData.filter(apt => apt.status === 'Completed').length,
        cancelled: appointmentData.filter(apt => apt.status === 'Cancelled').length,
      };
      setStats(statsData);
    } catch (error) {
      console.error('Data loading error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Initial load effect and refresh
  useEffect(() => {
    loadData();
  }, []);

  // Filtering logic effect (runs when appointments or filter criteria change)
  useEffect(() => {
    let filtered = appointments;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(apt => 
        apt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.contactNumber.includes(searchTerm) ||
        apt.problemDescription.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== "All") {
      filtered = filtered.filter(apt => apt.status === statusFilter);
    }

    // Location filter
    if (locationFilter !== "All") {
      filtered = filtered.filter(apt => apt.location === locationFilter);
    }

    // Date filter
    if (dateFilter !== "All") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = format(today, 'yyyy-MM-dd');
      
      if (dateFilter === "Today") {
        filtered = filtered.filter(apt => apt.appointmentDate === todayStr);
      } else if (dateFilter === "This Week") {
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.appointmentDate);
          aptDate.setHours(0, 0, 0, 0);
          return aptDate >= today && aptDate <= nextWeek;
        });
      } else if (dateFilter === "This Month") {
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.appointmentDate);
          return aptDate.getMonth() === today.getMonth() && aptDate.getFullYear() === today.getFullYear();
        });
      }
    }

    // Sort by date (newest first)
    const sorted = [...filtered].sort((a, b) => {
      const dateA = a.appointmentDate ? new Date(a.appointmentDate) : new Date(0);
      const dateB = b.appointmentDate ? new Date(b.appointmentDate) : new Date(0);
      return Number(dateB) - Number(dateA);
    });

    setFilteredAppointments(sorted);
  }, [appointments, searchTerm, statusFilter, locationFilter, dateFilter]);

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      await Appointment.update(appointmentId, { status: newStatus });
      // Refresh all data after update to ensure stats and table are consistent
      await loadData(); 
    } catch (error) {
      console.error('Error updating appointment status:', error);
    }
  };

  const handleUpdateAppointment = async () => {
    if (!selectedAppointment) return;
    try {
      setLoading(true);
      await Appointment.update(selectedAppointment.id || selectedAppointment.appointmentId, editForm);
      setIsEditModalOpen(false);
      setSelectedAppointment(null);
      await loadData(); // Refresh data
    } catch (error) {
      console.error("Error updating appointment:", error);
      alert("Failed to update appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleDeleteAppointment = async () => {
    const appointmentId = appointmentToDelete?.id || appointmentToDelete?.appointmentId;
    if (!appointmentId) return;
    
    try {
      setLoading(true);
      await Appointment.delete(appointmentId);
      setIsDeleteModalOpen(false);
      setAppointmentToDelete(null);
      await loadData(); // Refresh data
    } catch (error) {
      console.error("Error deleting appointment:", error);
      alert("Failed to delete appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <AlertCircle className="w-4 h-4" />;
      case 'Confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'Completed': return <CheckCircle className="w-4 h-4" />;
      case 'Cancelled': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ['Name', 'Age', 'Sex', 'Contact', 'Location', 'Date', 'Time', 'Status', 'Problem'],
      ...filteredAppointments.map(apt => [
        apt.name,
        apt.age || 'N/A',
        apt.sex || 'N/A',
        apt.contactNumber,
        apt.location,
        apt.appointmentDate,
        apt.preferredTime || 'N/A',
        apt.status,
        apt.problemDescription
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `appointments-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Since we use ProtectedRoute in App.jsx, we know the user is an admin here
  if (loading && appointments.length === 0) {
    return <LoadingSpinner />;
  }
  
  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Appointment Management</h1>
              <p className="text-gray-600">
                Welcome back, {user?.full_name || 'Admin'}. Manage and track patient appointments.
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex flex-wrap gap-3">
              <Button onClick={() => setIsAddModalOpen(true)} className="bg-green-600 hover:bg-green-700">
                <CalendarCheck className="w-4 h-4 mr-2" />
                New Appointment
              </Button>
              <Button onClick={loadData} variant="outline" disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button onClick={exportToCSV} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CalendarCheck className="w-8 h-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="w-8 h-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="w-8 h-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Confirmed</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.confirmed}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="w-8 h-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Cancelled</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.cancelled}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <label htmlFor="dashboard-search" className="sr-only">Search appointments</label>
              <Input
                id="dashboard-search"
                name="search"
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Locations</SelectItem>
                <SelectItem value="Delhi">Delhi</SelectItem>
                <SelectItem value="Kolkata">Kolkata</SelectItem>
                <SelectItem value="Panchkula">Panchkula</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Dates</SelectItem>
                <SelectItem value="Today">Today</SelectItem>
                <SelectItem value="This Week">This Week</SelectItem>
                <SelectItem value="This Month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Appointments Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
        >
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <CardTitle className="text-xl">All Appointments ({filteredAppointments.length})</CardTitle>
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  {/* Search and Filter Inputs are already above in a separate div. */}
                  {/* Keeping this header for title consistency with Card structure. */}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading && filteredAppointments.length === 0 ? (
                  <div className="text-center py-12">
                      <RefreshCw className="w-6 h-6 mx-auto text-gray-400 animate-spin"/>
                      <p className="mt-2 text-gray-500">Loading appointments...</p>
                  </div>
              ) : filteredAppointments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Patient
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Appointment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Location
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <AnimatePresence>
                        {filteredAppointments.map((appointment) => (
                          <motion.tr 
                            key={appointment.id} 
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
                                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                                    <span className="text-sm font-medium text-white">
                                      {(appointment.name || 'P').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                    </span>
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{appointment.name}</div>
                                  <div className="text-sm text-gray-500">
                                    {appointment.age && `Age: ${appointment.age}`}
                                    {appointment.age && appointment.sex && ' â€¢ '}
                                    {appointment.sex}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">{appointment.contactNumber}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900">
                                {appointment.appointmentDate ? format(new Date(appointment.appointmentDate), 'MMM dd, yyyy') : 'No date'}
                              </div>
                              <div className="text-sm text-gray-500">
                                {appointment.preferredTime || 'Time not specified'}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                                <span className="text-sm text-gray-900">{appointment.location}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge variant="outline" className={`${getStatusColor(appointment.status)} border`}>
                                <div className="flex items-center">
                                  {getStatusIcon(appointment.status)}
                                  <span className="ml-1">{appointment.status}</span>
                                </div>
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center space-x-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedAppointment(appointment);
                                    setIsViewModalOpen(true);
                                  }}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                {/* Added Edit and Delete buttons for future functionality */}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                      setSelectedAppointment(appointment);
                                      setEditForm({
                                        name: appointment.name || "",
                                        age: appointment.age || "",
                                        sex: appointment.sex || "Male",
                                        contactNumber: appointment.contactNumber || "",
                                        location: appointment.location || "",
                                        appointmentDate: appointment.appointmentDate || "",
                                        preferredTime: appointment.preferredTime || "",
                                        problemDescription: appointment.problemDescription || ""
                                      });
                                      setIsEditModalOpen(true);
                                  }}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>

                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                      setAppointmentToDelete(appointment);
                                      setIsDeleteModalOpen(true);
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                                
                                <Select
                                  value={appointment.status}
                                  onValueChange={(newStatus) => handleStatusUpdate(appointment.id, newStatus)}
                                >
                                  <SelectTrigger className="w-32">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                    <SelectItem value="Confirmed">Confirmed</SelectItem>
                                    <SelectItem value="Completed">Completed</SelectItem>
                                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalendarCheck className="w-12 h-12 mx-auto text-gray-400"/>
                  <h3 className="mt-4 text-lg font-semibold text-gray-800">No appointments found</h3>
                  <p className="mt-1 text-gray-500">There are no appointments matching your current filters.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* View Appointment Modal */}
        <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Appointment Details</DialogTitle>
              <DialogDescription>
                Complete information for this appointment
              </DialogDescription>
            </DialogHeader>
            
            {selectedAppointment && (
              <div className="grid gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Patient Name</label>
                    <p className="text-lg font-semibold">{selectedAppointment.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Contact Number</label>
                    <p className="text-lg">{selectedAppointment.contactNumber}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Age</label>
                    <p className="text-lg">{selectedAppointment.age || 'Not specified'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Sex</label>
                    <p className="text-lg">{selectedAppointment.sex || 'Not specified'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Appointment Date</label>
                    <p className="text-lg">{selectedAppointment.appointmentDate ? format(new Date(selectedAppointment.appointmentDate), 'PPP') : 'No date set'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Preferred Time</label>
                    <p className="text-lg">{selectedAppointment.preferredTime || 'Not specified'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Location</label>
                    <p className="text-lg">{selectedAppointment.location}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <Badge variant="outline" className={`${getStatusColor(selectedAppointment.status)} border mt-1`}>
                      <div className="flex items-center">
                        {getStatusIcon(selectedAppointment.status)}
                        <span className="ml-1">{selectedAppointment.status}</span>
                      </div>
                    </Badge>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">Problem Description</label>
                  <div className="mt-1 p-3 bg-gray-50 rounded-md border">
                    <p className="text-gray-900">{selectedAppointment.problemDescription}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">Appointment ID</label>
                  <p className="text-sm text-gray-600 font-mono">{selectedAppointment.appointmentId}</p>
                </div>
              </div>
            )}
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Appointment</DialogTitle>
                    <DialogDescription>
                        Modify patient and appointment details.
                    </DialogDescription>
                </DialogHeader>
                {selectedAppointment && (
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Name</label>
                            <Input
                                value={editForm.name}
                                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Contact</label>
                            <Input
                                value={editForm.contactNumber}
                                onChange={(e) => setEditForm({...editForm, contactNumber: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Age</label>
                            <Input
                                value={editForm.age}
                                onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Sex</label>
                            <Select 
                              value={editForm.sex} 
                              onValueChange={(val) => setEditForm({...editForm, sex: val})}
                            >
                                <SelectTrigger className="col-span-3">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Location</label>
                            <Select 
                              value={editForm.location} 
                              onValueChange={(val) => setEditForm({...editForm, location: val})}
                            >
                                <SelectTrigger className="col-span-3">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Delhi">Delhi</SelectItem>
                                    <SelectItem value="Kolkata">Kolkata</SelectItem>
                                    <SelectItem value="Panchkula">Panchkula</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Date</label>
                            <Input
                                type="date"
                                value={editForm.appointmentDate}
                                onChange={(e) => setEditForm({...editForm, appointmentDate: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Time</label>
                            <Input
                                value={editForm.preferredTime}
                                onChange={(e) => setEditForm({...editForm, preferredTime: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <label className="text-right text-sm font-medium pt-2">Problem</label>
                            <Textarea
                                value={editForm.problemDescription}
                                onChange={(e) => setEditForm({...editForm, problemDescription: e.target.value})}
                                className="col-span-3 min-h-[80px]"
                            />
                        </div>
                    </div>
                )}
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleUpdateAppointment} disabled={loading}>
                        {loading ? "Saving..." : "Save Changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>



        <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="w-5 h-5" />
                        Confirm Deletion
                    </DialogTitle>
                    <DialogDescription>
                        Are you sure you want to delete the appointment for <span className="font-semibold">{appointmentToDelete?.name}</span>? This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={handleDeleteAppointment} disabled={loading}>
                        {loading ? "Deleting..." : "Delete Appointment"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Appointment</DialogTitle>
                    <DialogDescription>
                        Enter details to create a new appointment manually.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                   <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Name</label>
                            <Input
                                value={addForm.name}
                                onChange={(e) => setAddForm({...addForm, name: e.target.value})}
                                className="col-span-3"
                                placeholder="Patient Name"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Contact</label>
                            <Input
                                value={addForm.contactNumber}
                                onChange={(e) => setAddForm({...addForm, contactNumber: e.target.value})}
                                className="col-span-3"
                                placeholder="Contact Number"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Location</label>
                            <Select 
                              value={addForm.location} 
                              onValueChange={(val) => setAddForm({...addForm, location: val})}
                            >
                                <SelectTrigger className="col-span-3">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Delhi">Delhi</SelectItem>
                                    <SelectItem value="Kolkata">Kolkata</SelectItem>
                                    <SelectItem value="Panchkula">Panchkula</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <label className="text-right text-sm font-medium">Date</label>
                            <Input
                                type="date"
                                value={addForm.appointmentDate}
                                onChange={(e) => setAddForm({...addForm, appointmentDate: e.target.value})}
                                className="col-span-3"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <label className="text-right text-sm font-medium pt-2">Problem</label>
                            <Textarea
                                value={addForm.problemDescription}
                                onChange={(e) => setAddForm({...addForm, problemDescription: e.target.value})}
                                className="col-span-3 min-h-[80px]"
                                placeholder="Description of the problem"
                            />
                        </div>
                   </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={async () => {
                        if (!addForm.name || !addForm.contactNumber) {
                            alert("Please fill in name and contact number");
                            return;
                        }
                        
                        try {
                            setLoading(true);
                            await Appointment.create({
                                ...addForm,
                                status: 'Confirmed'
                            });
                            setIsAddModalOpen(false);
                            // Reset form
                            setAddForm({
                                name: "",
                                age: "",
                                sex: "Male",
                                contactNumber: "",
                                location: "Delhi",
                                appointmentDate: format(new Date(), 'yyyy-MM-dd'),
                                preferredTime: "",
                                problemDescription: ""
                            });
                            await loadData();
                        } catch (err) {
                            console.error(err);
                            alert("Failed to create appointment");
                        } finally {
                            setLoading(false);
                        }
                    }}>
                        Create Appointment
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}

