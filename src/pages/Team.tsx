import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import teamData from '@/data/team.json';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Team = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h1>
          <p className="text-xl text-muted-foreground">
            Passionate plant experts dedicated to helping you grow
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamData.map((member) => (
            <Card key={member.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center p-8">
                    <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center text-4xl font-bold text-green-600">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="md:w-2/3 p-6">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-green-600 font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground mb-4">{member.bio}</p>
                    <div className="flex gap-3">
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} className="text-muted-foreground hover:text-blue-600 transition-colors">
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a href={member.social.twitter} className="text-muted-foreground hover:text-blue-400 transition-colors">
                          <Twitter className="h-5 w-5" />
                        </a>
                      )}
                      {member.social.instagram && (
                        <a href={member.social.instagram} className="text-muted-foreground hover:text-pink-600 transition-colors">
                          <Instagram className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-16">
          <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Join Our Team</h2>
              <p className="mb-6">
                We're always looking for passionate plant enthusiasts to join our growing family.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
              >
                View Open Positions
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Team;
