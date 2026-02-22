import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useGetStudent } from '../hooks/useQueries';
import { Users, Loader2 } from 'lucide-react';
import type { Student } from '../backend';

function StudentRow({ rollNumber }: { rollNumber: string }) {
  const { data: student, isLoading } = useGetStudent(rollNumber);

  if (isLoading) {
    return (
      <TableRow>
        <TableCell colSpan={6} className="text-center py-8">
          <Loader2 className="h-5 w-5 animate-spin mx-auto text-muted-foreground" />
        </TableCell>
      </TableRow>
    );
  }

  if (!student) {
    return null;
  }

  return (
    <TableRow className="hover:bg-muted/50 transition-colors">
      <TableCell className="font-medium">{student.name}</TableCell>
      <TableCell>
        <Badge variant="outline" className="font-mono">
          {student.rollNumber}
        </Badge>
      </TableCell>
      <TableCell>{student.mobileNumber}</TableCell>
      <TableCell>{student.studentClass}</TableCell>
      <TableCell>{student.branch}</TableCell>
      <TableCell className="max-w-xs truncate">{student.personalDetails}</TableCell>
    </TableRow>
  );
}

export default function StudentList() {
  const [rollNumbers, setRollNumbers] = useState<string[]>([]);

  useEffect(() => {
    const storedRollNumbers = JSON.parse(localStorage.getItem('studentRollNumbers') || '[]');
    setRollNumbers(storedRollNumbers);
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="space-y-1 pb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-2xl">Registered Students</CardTitle>
          </div>
          <CardDescription>
            View all students registered in the system ({rollNumbers.length} total)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {rollNumbers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground text-lg">No students registered yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Add your first student using the "Add New" tab
              </p>
            </div>
          ) : (
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Roll Number</TableHead>
                    <TableHead className="font-semibold">Mobile Number</TableHead>
                    <TableHead className="font-semibold">Class</TableHead>
                    <TableHead className="font-semibold">Branch</TableHead>
                    <TableHead className="font-semibold">Personal Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rollNumbers.map((rollNumber) => (
                    <StudentRow key={rollNumber} rollNumber={rollNumber} />
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
