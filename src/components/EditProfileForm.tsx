import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface UserProfile {
  id?: string;
  name: string;
  age: string;
  education: string;
  state: string;
  district: string;
  currentRole: string;
  currentSkills: string[];
  customSkills: string;
  desiredJob: string;
  relocate: boolean;
}

interface EditProfileFormProps {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedProfile: UserProfile) => void;
}

const skillOptions = [
  { id: 'communication', label: 'Communication', icon: '🗣️' },
  { id: 'leadership', label: 'Leadership', icon: '👑' },
  { id: 'teamwork', label: 'Teamwork', icon: '🤝' },
  { id: 'problem-solving', label: 'Problem Solving', icon: '🧩' },
  { id: 'time-management', label: 'Time Management', icon: '⏰' },
  { id: 'adaptability', label: 'Adaptability', icon: '🔄' },
  { id: 'creativity', label: 'Creativity', icon: '🎨' },
  { id: 'critical-thinking', label: 'Critical Thinking', icon: '🧠' }
];

export function EditProfileForm({ profile, isOpen, onClose, onSave }: EditProfileFormProps) {
  const [formData, setFormData] = useState<UserProfile>(profile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleSkillToggle = (skillId: string) => {
    setFormData(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skillId)
        ? prev.currentSkills.filter(s => s !== skillId)
        : [...prev.currentSkills, skillId]
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="education">Education</Label>
                  <Input
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold">Location</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="district">District</Label>
                  <Input
                    id="district"
                    value={formData.district}
                    onChange={(e) => setFormData(prev => ({ ...prev, district: e.target.value }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Career Information */}
          <Card>
            <CardContent className="p-4 space-y-4">
              <h3 className="font-semibold">Career Information</h3>
              <div>
                <Label htmlFor="currentRole">Current Role</Label>
                <Input
                  id="currentRole"
                  value={formData.currentRole}
                  onChange={(e) => setFormData(prev => ({ ...prev, currentRole: e.target.value }))}
                />
              </div>
              
              <div>
                <Label>Current Skills</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {skillOptions.map((skill) => (
                    <div key={skill.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={skill.id}
                        checked={formData.currentSkills.includes(skill.id)}
                        onCheckedChange={() => handleSkillToggle(skill.id)}
                      />
                      <Label htmlFor={skill.id} className="text-sm">
                        {skill.icon} {skill.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="customSkills">Additional Skills</Label>
                <Textarea
                  id="customSkills"
                  value={formData.customSkills}
                  onChange={(e) => setFormData(prev => ({ ...prev, customSkills: e.target.value }))}
                  placeholder="Describe any additional skills..."
                />
              </div>

              <div>
                <Label htmlFor="desiredJob">Desired Job Role</Label>
                <Input
                  id="desiredJob"
                  value={formData.desiredJob}
                  onChange={(e) => setFormData(prev => ({ ...prev, desiredJob: e.target.value }))}
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="relocate"
                  checked={formData.relocate}
                  onCheckedChange={(checked) => 
                    setFormData(prev => ({ ...prev, relocate: checked as boolean }))
                  }
                />
                <Label htmlFor="relocate">Willing to relocate</Label>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}