import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useGetStudent, useRecordAttendance, useGetAttendanceRecords } from '../hooks/useQueries';
import { toast } from 'sonner';
import { ClipboardCheck, Loader2, Calendar, History } from 'lucide-react';
import { format } from 'date-fns';

function AttendanceRow({ rollNumber, onAttendanceMarked }: { rollNumber: string; onAttendanceMarked: () => void }) {
  const { data: student } = useGetStudent(rollNumber);
  const [isPresent, setIsPresent] = useState(false);
  const recordAttendanceMutation = useRecordAttendance();

  if (!student) return null;

  const handleMarkAttendance = async () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const status = isPresent ? 'Present' : 'Absent';

    try {
      await recordAttendanceMutation.mutateAsync({
        rollNumber,
        date: today,
        status,
      });
      toast.success(`Attendance marked for ${student.name}`);
      onAttendanceMarked();
    } catch (error) {
      toast.error('Failed to mark attendance');
    }
  };

  return (
    <TableRow className="hover:bg-muted/50 transition-colors">
      <TableCell className="font-medium">{student.name}</TableCell>
      <TableCell>
        <Badge variant="outline" className="font-mono">
          {student.rollNumber}
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Checkbox
            id={`attendance-${rollNumber}`}
            checked={isPresent}
            onCheckedChange={(checked) => setIsPresent(checked as boolean)}
            disabled={recordAttendanceMutation.isPending}
          />
          <Label
            htmlFor={`attendance-${rollNumber}`}
            className="cursor-pointer text-sm font-medium"
          >
            {isPresent ? 'Present' : 'Absent'}
          </Label>
        </div>
      </TableCell>
      <TableCell>
        <Button
          size="sm"
          onClick={handleMarkAttendance}
          disabled={recordAttendanceMutation.isPending}
        >
          {recordAttendanceMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-3 w-3 animate-spin" />
              Saving...
            </>
          ) : (
            'Mark'
          )}
        </Button>
      </TableCell>
    </TableRow>
  );
}

function AttendanceHistory({ rollNumber }: { rollNumber: string }) {
  const { data: student } = useGetStudent(rollNumber);
  const { data: records = [], isLoading } = useGetAttendanceRecords(rollNumber);

  if (!student) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-sm">{student.name}</h4>
        <Badge variant="outline" className="font-mono text-xs">
          {student.rollNumber}
        </Badge>
      </div>

      {isLoading ? (
        <div className="text-center py-4">
          <Loader2 className="h-4 w-4 animate-spin mx-auto text-muted-foreground" />
        </div>
      ) : records.length === 0 ? (
        <p className="text-sm text-muted-foreground">No attendance records yet</p>
      ) : (
        <div className="space-y-2">
          {records.map((record, index) => (
            <div
              key={index}
              className="flex items-center justify-between text-sm p-2 rounded-md bg-muted/30"
            >
              <span className="text-muted-foreground">{record.date}</span>
              <Badge
                variant={record.status === 'Present' ? 'default' : 'destructive'}
                className="text-xs"
              >
                {record.status}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AttendanceTracker() {
  const [rollNumbers, setRollNumbers] = useState<string[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const today = format(new Date(), 'MMMM d, yyyy');

  useEffect(() => {
    const storedRollNumbers = JSON.parse(localStorage.getItem('studentRollNumbers') || '[]');
    setRollNumbers(storedRollNumbers);
  }, []);

  const handleAttendanceMarked = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="shadow-lg">
        <CardHeader className="space-y-1 pb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <ClipboardCheck className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-2xl">Mark Attendance</CardTitle>
          </div>
          <CardDescription className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {today}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {rollNumbers.length === 0 ? (
            <div className="text-center py-12">
              <ClipboardCheck className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground text-lg">No students to track</p>
              <p className="text-sm text-muted-foreground mt-2">
                Add students first to mark their attendance
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Name</TableHead>
                    <TableHead className="font-semibold">Roll Number</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rollNumbers.map((rollNumber) => (
                    <AttendanceRow
                      key={rollNumber}
                      rollNumber={rollNumber}
                      onAttendanceMarked={handleAttendanceMarked}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {rollNumbers.length > 0 && (
        <Card className="shadow-lg">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <History className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-2xl">Attendance History</CardTitle>
            </div>
            <CardDescription>View past attendance records for all students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rollNumbers.map((rollNumber) => (
                <div key={`${rollNumber}-${refreshKey}`} className="p-4 rounded-lg border bg-card">
                  <AttendanceHistory rollNumber={rollNumber} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
