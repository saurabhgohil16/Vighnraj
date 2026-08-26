export default {
  name: 'galleryMedia',
  title: 'Gallery Media',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Aagman', value: 'Aagman' },
          { title: 'Sthapana', value: 'Sthapana' },
          { title: 'Visargan', value: 'Visargan' },
          { title: 'Decoration', value: 'Decoration' },
          { title: 'Other', value: 'Other' }
        ]
      },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Photo', value: 'photo' },
          { title: 'Video', value: 'video' }
        ]
      },
      validation: (Rule: any) => Rule.required()
    },
    {
      name: 'media',
      title: 'Cloudinary Media',
      type: 'cloudinary.asset',
      description: 'The media uploaded to Cloudinary',
      validation: (Rule: any) => Rule.required()
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category'
    }
  }
}
