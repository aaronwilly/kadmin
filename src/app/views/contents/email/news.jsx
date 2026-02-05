import { Button } from "../../../../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Input } from "../../../../components/ui/input"
import { Label } from "../../../../components/ui/label"
import { Checkbox } from "../../../../components/ui/checkbox"
import { Send, Users } from "lucide-react"
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Snackbar } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { GetEmailTemplates, GetUsers, SendingEmailToUser } from 'app/common/api';
import ReactQuill from 'react-quill';
import "react-quill/dist/quill.snow.css";
import { uploadcaretImageUpload } from 'app/common/thirdparty';

export default function EmailPage() {

  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState(null);
  const [isAll, setIsAll] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const quillRef = useRef(null);

  const schema = Yup.object().shape({
    title: Yup.string().required('Subject is required'), // Validation rule for the title field
  });

  const { register, handleSubmit, formState: { errors }, setValue, reset, watch } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: 'Request for Additional Information Regarding Account Verification',
      filter: ''
    },
  });

  useEffect(() => {
    onGetEmailTemplates();
    // eslint-disable-next-line
  }, []);

  const onGetEmailTemplates = async () => {
    const response = await GetEmailTemplates();
    setTemplates(response);
    setDescription(response[0].description)
    setValue("title", response[0].title);
  }

  const onClickMyBlog = (x) => {
    setDescription(templates[x].description)
    setValue("title", templates[x].title);
  }

  useEffect(() => {
    // @ts-ignore
    quillRef.current
      .getEditor()
      .getModule('toolbar')
      .addHandler('image', () => {
        const input = document.createElement('input')
        input.setAttribute('type', 'file')
        input.setAttribute('accept', 'image/*')
        input.click()
        input.onchange = async () => {
          if (!input.files || !input?.files?.length || !input?.files?.[0])
            return

          const editor = quillRef?.current?.getEditor()
          const file = input.files[0]

          const response = await uploadcaretImageUpload(file);

          const range = editor.getSelection(true)
          editor.insertEmbed(
            range.index,
            'image',
            response?.cdnUrl
          )
        }
      })
  }, [quillRef])

  useEffect(() => {
    const fetchData = async () => {
      const response = await GetUsers();
      if (response) {
        const reUsers = response.map(item => {
          return {
            ...item,
            displayName: (item?.name),
          }
        }).filter(item => item?.email && !item.email?.includes('@privaterelay.appleid.com'))
        setUsers(reUsers);
      }
    }

    fetchData().then();
  }, [])

  const onUpload = async (data) => {

    const body = {
      subject: watch("title"),
      emails: selectedUsers, // Change the param in backend [To-Do]
      description: description.toString('html'),
      isAll
    }

    const response = await SendingEmailToUser(body);

    response?.success && setOpen(true);
    response?.success && reset({ creatorId: '' });
  }

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  const displayUsers = useMemo(() => {
    if(watch('filter')){
      return users.filter(x => x.email.includes(watch('filter') || x.name.includes(watch('filter'))))
    }else{
      return users
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [users, watch('filter')])

  return (
    <div className="container mx-auto py-6">

      <div className="grid gap-6 md:grid-cols-[1fr_350px]">
        <div className="space-y-6">
          <Card>

            <CardHeader>
              <CardTitle>Compose Email</CardTitle>
              <CardDescription>Select a template and customize your email</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="template">Select Template</Label>
                <select 
                  id="template" 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  onChange={(e) => {
                    const selectedIndex = e.target.selectedIndex - 1; // subtract 1 for the placeholder
                    if (selectedIndex >= 0) {
                      onClickMyBlog(selectedIndex);
                    }
                  }}
                >
                  <option value="">Select a template</option>
                  {templates.map((item, index) => <option value={index}>{item.title}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Email Title</Label>
                <Input 
                  id="subject" 
                  placeholder="Enter Title" 
                  placeholderText
                  defaultValue="Please Update Title" 
                  {...register("title")}  
                  helperText={errors.title?.message} // Display the error message
                  error={!!errors.title} // Show error state if title has an error
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Email Content</Label>
                <ReactQuill
                  ref={quillRef}
                  theme="snow"
                  value={description}
                  onChange={(value) => setDescription(value)}
                  modules={{
                    toolbar: [
                      [{ 'header': [1, 2, false] }],
                      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                      [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
                      ['link', 'image'],
                      ['clean']
                    ],
                  }}
                  formats={[
                    'header',
                    'bold', 'italic', 'underline', 'strike', 'blockquote',
                    'list', 'bullet', 'indent',
                    'link', 'image'
                  ]}
                />

              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button variant="outline" onClick={handleSubmit(onUpload)}>
                <Send className="h-4 w-4 mr-2" />
                Send Email
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{users.length} Recipients  </CardTitle>
              <CardDescription>Select users to receive this email</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center space-x-2 rounded-md bg-blue-600 py-2.5 px-2.5 border border-transparent text-sm text-white transition-all shadow-sm">
                <Checkbox 
                  id="select-all" 
                  checked={isAll}
                  onCheckedChange={(checked) => {
                    setIsAll(checked === true)
                  }}
                />
                <Label htmlFor="select-all" className="font-medium">
                  Select All Users
                </Label>
              </div>

              <div className="space-y-2 mb-2">
                <Input 
                  id="filter" 
                  placeholder="Filter email" 
                  {...register("filter")}  
                />
              </div>

              {!isAll && <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {displayUsers.map((user) => (
                  <div key={user.id} className="flex items-center space-x-2 border-b pb-2">
                    
                    <Checkbox 
                      id={`user-${user.id}`} 
                      checked={selectedUsers.includes(user.email)}
                      onCheckedChange={(checked) => {
                        if(selectedUsers.includes(user.email)){
                          setSelectedUsers(selectedUsers.filter(x => x !== user.email))
                        }else{
                          setSelectedUsers([...selectedUsers, user.email])
                        }
                      }}
                    />
                    
                    <div className="flex-1">
                      <Label htmlFor={`user-${user.id}`} className="font-medium">
                        {user.name}
                      </Label>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  
                  </div>
                ))}
              </div>}
            </CardContent>

            <CardFooter>
              <div className="w-full flex justify-between items-center">
                <div className="rounded-md bg-slate-800 py-0.5 px-2.5 border border-transparent text-sm text-white transition-all shadow-sm">
                  <Users className="h-4 w-4 inline mr-1" />
                  {isAll ? users.length : selectedUsers.length} users selected
                </div>
                {/* <Button variant="outline" size="sm">
                  Filter Users
                </Button> */}
              </div>
            </CardFooter>
          </Card>

          <Card>
            
            <CardHeader>
              <CardTitle>Email Filter</CardTitle>
              <CardDescription>Configure additional options</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="track-opens" defaultChecked disabled/>
                <Label htmlFor="track-opens">Email</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox checked={false} id="track-clicks" defaultChecked disabled/>
                <Label htmlFor="track-clicks">In-App Notification</Label>
              </div>
            </CardContent>

          </Card>
        </div>
      </div>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        onClose={handleClose}
        message='Sent the email to the users successfully!'
      />

    </div>
  )
}