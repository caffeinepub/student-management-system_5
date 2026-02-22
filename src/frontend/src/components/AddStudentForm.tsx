import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useAddStudent } from '../hooks/useQueries';
import { toast } from 'sonner';
import { Loader2, UserPlus } from 'lucide-react';

interface AddStudentFormProps {
  onStudentAdded: () => void;
}

export default function AddStudentForm({ onStudentAdded }: AddStudentFormProps) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [personalDetails, setPersonalDetails] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [branch, setBranch] = useState('');

  const addStudentMutation = useAddStudent();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !mobileNumber.trim() || !rollNumber.trim() || !personalDetails.trim() || !studentClass.trim() || !branch.trim()) {
      toast.error('All fields are required');
      return;
    }

    try {
      await addStudentMutation.mutateAsync({
        name: name.trim(),
        mobileNumber: mobileNumber.trim(),
        rollNumber: rollNumber.trim(),
        personalDetails: personalDetails.trim(),
        studentClass: studentClass.trim(),
        branch: branch.trim(),
      });

      // Store roll number in localStorage for student list
      const storedRollNumbers = JSON.parse(localStorage.getItem('studentRollNumbers') || '[]');
      if (!storedRollNumbers.includes(rollNumber.trim())) {
        storedRollNumbers.push(rollNumber.trim());
        localStorage.setItem('studentRollNumbers', JSON.stringify(storedRollNumbers));
      }

      toast.success('Student added successfully!');
      setName('');
      setMobileNumber('');
      setRollNumber('');
      setPersonalDetails('');
      setStudentClass('');
      setBranch('');
      onStudentAdded();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add student';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="space-y-1 pb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <UserPlus className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-2xl">Add New Student</CardTitle>
          </div>
          <CardDescription>Enter student information to register them in the system</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter student's full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={addStudentMutation.isPending}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rollNumber" className="text-base">
                Roll Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="rollNumber"
                type="text"
                placeholder="Enter roll number (e.g., 2024001)"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                disabled={addStudentMutation.isPending}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobileNumber" className="text-base">
                Mobile Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mobileNumber"
                type="tel"
                placeholder="Enter mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                disabled={addStudentMutation.isPending}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentClass" className="text-base">
                Class <span className="text-destructive">*</span>
              </Label>
              <Input
                id="studentClass"
                type="text"
                placeholder="Enter class (e.g., B.Tech 3rd Year)"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                disabled={addStudentMutation.isPending}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch" className="text-base">
                Branch <span className="text-destructive">*</span>
              </Label>
              <Input
                id="branch"
                type="text"
                placeholder="Enter branch (e.g., Computer Science)"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                disabled={addStudentMutation.isPending}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="personalDetails" className="text-base">
                Personal Details <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="personalDetails"
                placeholder="Enter additional details (address, emergency contact, etc.)"
                value={personalDetails}
                onChange={(e) => setPersonalDetails(e.target.value)}
                disabled={addStudentMutation.isPending}
                rows={4}
                className="resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={addStudentMutation.isPending}
              className="w-full h-11 text-base"
              size="lg"
            >
              {addStudentMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding Student...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add Student
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
